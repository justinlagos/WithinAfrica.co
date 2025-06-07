import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { Config } from 'src/config';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { AmadeusEndpoints, BookingStatus } from 'src/libs/common/constants/constants';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { User } from 'src/modules/auth/entity/user.entity';
import { AFRICAN_COUNTRY_CODES } from 'src/libs/common/countries/countries';
import { HotelBookingDataDto, HotelBookingWrapperDto } from '../dto/hotel-booking.dto';
import { HotelRepository } from 'src/modules/hotel/repository/hotels.repository'; 
import { BadRequestException } from '@nestjs/common';
import { HotelOrderWrapperDto } from '../dto/amadeus-v1-booking.dto';

@Injectable()
export class AmadeusService {
  private readonly logger = new Logger(AmadeusService.name);
  private accessToken: string | null = null;
  private tokenExpiry = 0;

  constructor(@Inject('AMADEUS_CLIENT') private readonly amadeusClient: AxiosInstance,
  private readonly hotelRepository: HotelRepository,
) {}

  private async getAccessToken(): Promise<string> {
    const now = Date.now();
    if (this.accessToken && this.tokenExpiry > now) return this.accessToken;

    try {
      const params = new URLSearchParams();
      params.append('grant_type', 'client_credentials');
      params.append('client_id', Config.AMADEUS_CLIENT_ID);
      params.append('client_secret', Config.AMADEUS_CLIENT_SECRET);

      // this.logger.debug('CLIENT_ID:', Config.AMADEUS_CLIENT_ID);
      // this.logger.debug('CLIENT_SECRET:', Config.AMADEUS_CLIENT_SECRET);

      const response = await this.amadeusClient.post(
        'https://test.api.amadeus.com/v1/security/oauth2/token',
        params.toString(),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
      );

      this.accessToken = response.data.access_token;
      this.tokenExpiry = now + response.data.expires_in * 1000;
      this.logger.debug('Amadeus access token acquired');
      this.logger.debug(`Retrieved Amadeus token: ${this.accessToken}`);

      return this.accessToken;
    } catch (error) {
      this.logger.error('Token acquisition failed', error?.response?.data || error.message);
      handleErrorCatch(error);
    }
  }
  private generateInvoice(
    user: { id: number; email: string; firstName?: string; lastName?: string },
    bookingRef: string,
    offerId: string,
    hotelId: string,
  ) {
    return {
      invoiceId: `INV-${bookingRef}`,
      customer: user.firstName && user.lastName
        ? `${user.firstName} ${user.lastName}`
        : `User-${user.id}`,
      userEmail: user.email,
      offerId,
      hotelId,
      amount: 'N/A (Demo)',
      status: 'BOOKED',
      date: new Date().toISOString(),
    };
  }
  
  // private mapToAmadeusPayload(dto: HotelBookingWrapperDto, offer: any) {
    // return {
      // data: {
        // offerId: offer.id,
        // guests: dto.guests.map((g, index) => ({
          // id: index + 1,
          // name: {
            // title: g.title,
            // firstName: g.firstName,
            // lastName: g.lastName,
          // },
          // contact: {
            // phone: g.phone,
            // email: g.email,
          // },
        // })),
        // payments: [
          // {
            // id: 1,
            // method: 'creditCard',
            // card: {
              // vendorCode: dto.payment.paymentCard.paymentCardInfo.vendorCode,
              // cardNumber: dto.payment.paymentCard.paymentCardInfo.cardNumber,
              // expiryDate: dto.payment.paymentCard.paymentCardInfo.expiryDate,
            // },
          // },
        // ],
        // rooms: [
          // {
            // guestIds: dto.guests.map((_, i) => i + 1),
            // paymentId: 1,
            // specialRequest: 'I will arrive at midnight',
          // },
        // ],
      // },
    // };
  // }
  
  async searchHotels(payload: HotelSearchDto): Promise<{ hotels: HotelSearchResult[]; total: number; message?: string }> {
    try {
      const token = await this.getAccessToken();
      const { destination, checkInDate, checkOutDate, guests, page = 1, size = 10 } = payload;

      this.logger.debug(`Searching hotels for cityCode=${destination}, checkIn=${checkInDate}, checkOut=${checkOutDate}, guests=${guests}`);

      let allHotelsInCity: any[] = [];
      let total = 0;

      try {
        const cityResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_BY_CITY, {
          headers: { Authorization: `Bearer ${token}` },
          params: {
            cityCode: destination,
            radius: payload.radius || 10,
            radiusUnit: 'KM',
            hotelSource: 'ALL',
          },
        });

        allHotelsInCity = cityResponse.data?.data || [];
        total = allHotelsInCity.length;

        if (!total) {
          return { hotels: [], total: 0, message: `No hotels found in ${destination}.` };
        }
      } catch (error) {
        if (error.response?.data?.errors?.[0]?.code === 895 || error.response?.status === 400) {
          this.logger.warn(`Amadeus returned 895 — No hotels found for ${destination}`);
          return { hotels: [], total: 0, message: `No hotels available for ${destination}.` };
        }

        this.logger.error('Hotel search failed', error);
        handleErrorCatch(error);
      }

      const offset = (page - 1) * size;
      const paginated = allHotelsInCity.slice(offset, offset + size);

      const paginatedHotelIds = paginated
        .map((h: any) => h.hotelId)
        .filter((id: string) => typeof id === 'string' && id.trim().length > 0);

      if (!paginatedHotelIds.length) {
        this.logger.warn('❌ No valid hotel IDs found after filtering.');
        return { hotels: [], total, message: `No valid hotels found in ${destination}` };
      }

      this.logger.debug(`Found ${total} hotels, using ${paginatedHotelIds.length} valid IDs...`);

      let hotels: any[] = [];
      try {
        const offersResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_OFFERS, {
          headers: { Authorization: `Bearer ${token}` },
          params: {
            hotelIds: paginatedHotelIds.join(','),
            checkInDate,
            checkOutDate,
            adults: guests,
          },
        });

        hotels = offersResponse.data?.data || [];
        this.logger.debug(`Offers received for ${hotels.length} hotels.`);
      } catch (offerError) {
        this.logger.warn('Offer fetch failed. Returning empty result.', offerError?.response?.data || offerError.message);
      }

      if (!hotels.length) {
        const cityName = (payload as any).resolvedCityName || destination;
        this.logger.warn(`No hotels with offers found in ${cityName}`);
        return { hotels: [], total, message: `No hotels with offers available in ${cityName}` };
      }

      const ratingsMap: Record<string, number> = {};
      try {
        const ratedHotelIds = hotels
          .slice(0, 20)
          .map((h) => h.hotel?.hotelId)
          .filter(Boolean)
          .join(',');

        if (ratedHotelIds) {
          const ratingsResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_RATINGS, {
            params: { hotelIds: ratedHotelIds },
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: 'application/json',
            },
          });

          for (const r of ratingsResponse.data?.data || []) {
            ratingsMap[r.hotelId] = r.overallRating;
          }
        }
      } catch (ratingsError) {
        this.logger.warn('Hotel ratings fetch failed:', ratingsError?.response?.data || ratingsError.message);
      }

      const result = hotels
        .filter((item: any) => item?.hotel?.hotelId && item?.offers?.[0])
        .map((item: any) => ({
          id: item.hotel.hotelId,
          name: item.hotel.name,
          city: item.hotel.cityCode,
          country: item.hotel.address?.countryCode || '',
          latitude: item.hotel.latitude || item.hotel.geoCode?.latitude,
          longitude: item.hotel.longitude || item.hotel.geoCode?.longitude,
          price: parseFloat(item.offers?.[0]?.price?.total || '0'),
          currency: item.offers?.[0]?.price?.currency || '',
          rating: ratingsMap[item.hotel.hotelId] || 0,
          amenities: [],
          images: (item.hotel.media || [])
          .filter((m: any) => m?.uri)
          .map((m: any) => m.uri).slice(0, 5)
          
        }));

      this.logger.debug(`Mapped ${result.length} final hotel result(s) from offers.`);
      return { hotels: result, total };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getHotelRating(hotelId: string) {
    this.logger.debug(`[getHotelRating] Requesting rating for hotelId: ${hotelId}`);
    const token = await this.getAccessToken();
    this.logger.debug('[getHotelRating] Access token acquired');
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json', 
    };
    this.logger.debug('[getHotelRating] Sending GET request to /v2/e-reputation/hotel-sentiments with:', {
      params: { hotelIds: hotelId },
      headers,
    });
    try{
    const response = await this.amadeusClient.get(
      'https://test.api.amadeus.com/v2/e-reputation/hotel-sentiments', 
      {
      params: { 
        hotelIds: hotelId,
      },
      headers,
      },
    );
    const result = response.data?.data || [];
    if (!result.length) {
      this.logger.warn(`[getHotelRating] No sentiment data returned for hotelId: ${hotelId}`);
    } else {
      this.logger.debug(`[getHotelRating] Sentiment data received for hotelId: ${hotelId}`);
    }
    
    return result;
  } catch(error){
    this.logger.error('[getHotelRating] Request failed', error?.response?.data || error.message);
    throw error;
  }
  }
  
async getCitiesByKeyword(keyword: string) {
    try {
      const token = await this.getAccessToken();
  
      const response = await this.amadeusClient.get(
        'https://test.api.amadeus.com/v1/reference-data/locations/cities',
        {
          params: { keyword, max: 10 },
          headers: { Authorization: `Bearer ${token}` },
        },
      );
  
      const results = response.data?.data || [];
      const africanResults = results.filter(
        (r) => AFRICAN_COUNTRY_CODES.has(r.address?.countryCode)
      );
  
      if (africanResults.length) return africanResults;
  
      return results;
    } catch (error) {
      this.logger.error('City autocomplete failed:', error?.response?.data || error.message);
      handleErrorCatch(error);
    }
  }  
  async getHotelById(hotelId: string) {
    const token = await this.getAccessToken();
    const response = await this.amadeusClient.get(
      'https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-hotels',
       {
      params: { hotelIds: hotelId },
      headers: { Authorization: `Bearer ${token}` },
       }
  );
    const hotels = response.data?.data || [];
    return hotels.map((hotel) => ({
      ...hotel,
      images: hotel.media?.map((media) => media.uri) || [],
    }));
  
  }
  async getHotelOffersById(
    hotelIds: string,
    query: {
      checkInDate?: string;
      checkOutDate?: string;
      guests?: {
        adults?: number;
        children?: number;
        childAges?: number[];
      }[];
      roomQuantity?: number;
      currency?: string;
    }
  ): Promise<any[]> {
    this.logger.debug(`[AmadeusService] getHotelOffersById: ${hotelIds}`);
  
    try {
      const token = await this.getAccessToken();
      const params: Record<string, any> = { hotelIds };
  
      // if (query.checkInDate) params.checkInDate = query.checkInDate;
      // if (query.checkOutDate) params.checkOutDate = query.checkOutDate;
      // if (query.roomQuantity) params.roomQuantity = query.roomQuantity;
      // if (query.currency) params.currency = query.currency;
  
      const guest = query.guests?.[0];
      if (guest?.adults) params.adults = guest.adults;
      // if (guest?.children) params.children = guest.children;
      // if (guest?.childAges?.length) {
        // params.childAge = guest.childAges.join(',');
      // }
  
      this.logger.debug('[getHotelOffersById] Final Params:', params);
  
      const response = await this.amadeusClient.get(
        'https://test.api.amadeus.com/v3/shopping/hotel-offers',
        {
          headers: { Authorization: `Bearer ${token}` },
          params,
        },
      );
  
      this.logger.debug('[getHotelOffersById] Response Received');
      return response.data;
    } catch (error) {
      this.logger.error('[getHotelOffersById] error:', error?.response?.data || error.message);
      return [];
    }
  }
  
  private formatHotelRooms(data: any): any[] {
    const offers = data?.data?.offers || [];
    const description = data?.data?.hotel?.description?.text || '';
    const roomMap: Record<string, any> = {};

    for (const offer of offers) {
      const roomType = offer?.room?.typeEstimated?.category || 'Standard';
      const key = roomType + offer?.room?.description?.text;

      if (!roomMap[key]) {
        roomMap[key] = {
          roomName: roomType,
          roomDescription: offer?.room?.description?.text || description,
          bedType: offer?.room?.typeEstimated?.bedType,
          amenities: offer?.room?.amenities || [],
          offers: [],
        };
      }

      roomMap[key].offers.push({
        offerId: offer.id,
        price: offer.price,
        cancellationPolicy: offer.policies?.cancellation?.description || 'N/A',
      });
    }

    return Object.values(roomMap);
  }
//   async bookHotel(offerId: string, dto: HotelBookingDataDto, user: User) {

  
//   // const existing = await this.hotelRepository.findOne({
//   // where: { offerId: dto.offerId },
//   // });

//   // if (existing) {
//   // this.logger.warn(`[Booking Blocked] Offer already booked: ${dto.offerId}`);
//   // throw new BadRequestException('This offer has already been booked.');
//   // }

//     this.logger.debug('Incoming booking DTO:', JSON.stringify(dto, null, 2));
//     const token = await this.getAccessToken();
  
//     // Extract the offer ID from the DTO
//     const updatedOffer = await this.repriceSingleOffer(dto.offerId);
  
//     const payload = {
//       data: {
//         offerId: updatedOffer?.data?.id,
//         guests: dto.guests.map((g, i) => ({
//           id: g.id ?? i + 1,
//           name: {
//             title: g.name.title,
//             firstName: g.name.firstName,
//             lastName: g.name.lastName,
//           },
//           contact: {
//             phone: g.contact.phone,
//             email: g.contact.email,
//           },
//         })),
//         payments: dto.payments.map((p) => ({
//           id: p.id,
//           method: p.method,
//           card: {
//             vendorCode: p.card.vendorCode,
//             cardNumber: p.card.cardNumber,
//             expiryDate: p.card.expiryDate,
//           },
//         })),
//         rooms: dto.rooms.map((r) => ({
//           guestIds: r.guestIds,
//           paymentId: r.paymentId,
//           specialRequest: r.specialRequest,
//         })),
//       },
//     };
  
//     this.logger.debug('Booking payload:', JSON.stringify(payload, null, 2));
  
//     try {
//       const response = await this.amadeusClient.post(
//         '/v1/booking/hotel-bookings',
//         payload,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         },
//       );
//       const data = response.data;
  
//       return {
//         amadeusConfirmation: data,
//         localBooking: {
//           offerId: updatedOffer?.data?.id,
//           bookingReference: data?.[0]?.associatedRecords?.[0]?.reference || data?.[0]?.id,
//           userId: user.id,
//           status: BookingStatus.BOOKED,
//           numberOfGuests: dto.guests.length,
//         },
//       };
//     } catch (error) {
//       const amadeusError = error?.response?.data || error.message;
//       this.logger.error('Hotel booking failed', amadeusError);
//       // this.logger.error('Hotel booking failed', error?.response?.data || error.message);
//       // handleErrorCatch(error);
//       const finalOfferId = updatedOffer?.data?.id || dto.offerId;

//       const existing = await this.hotelRepository.findOne({
//         where: { offerId: finalOfferId },
//       });
      
//       if (existing) {
//         this.logger.warn(`[Booking Blocked] Offer already booked: ${finalOfferId}`);
//         throw new BadRequestException('This offer has already been booked');
//       }
      
//       const fakeBookingRef = `DEMO-${Date.now()}`;
//       this.logger.warn(`[DEMO MODE] Returning simulated booking reference: ${fakeBookingRef}`);

//       const invoice = this.generateInvoice(
//         {
//           id: Number(user.id),
//           email: user.email,
//           firstName: (user as any).firstName,
//           lastName: (user as any).lastName,
//         },
//         fakeBookingRef,
//         finalOfferId
//       );
      
//       this.logger.debug(`[DEMO MODE] Generated invoice: ${JSON.stringify(invoice, null, 2)}`);

//       const saved = await this.hotelRepository.save(
//         this.hotelRepository.create({
//           hotelId: dto.hotelId || 'UNKNOWN',
//           offerId: finalOfferId,
//           name: updatedOffer?.data?.hotel?.name || 'Demo Hotel',
//           city: updatedOffer?.data?.hotel?.cityCode || 'Demo City',
//           country: updatedOffer?.data?.hotel?.address?.countryCode || 'XX',
//           latitude: updatedOffer?.data?.hotel?.latitude || 0,       
//           longitude: updatedOffer?.data?.hotel?.longitude || 0,
//           price: 0,
//           currency: 'USD',
//           bookingReference: fakeBookingRef,
//           userId: user.id,
//           status: BookingStatus.BOOKED,
//           numberOfGuests: dto.guests.length,
//          checkInDate: dto.checkInDate || new Date().toISOString().slice(0, 10),
//          checkOutDate: dto.checkOutDate || new Date().toISOString().slice(0, 10),
//           createdAt: new Date(),
//         }),
//       );
      
//       return {
//         amadeusConfirmation: {
//           message: 'Simulated booking success (Amadeus error masked)',
//           error: amadeusError,
//         },
//         localBooking: saved,
//         invoice,
//       };
      
//   }
// }
  
// async bookHotel(offerId: string, dto: HotelBookingDataDto, user: User) {
//   // 🛑 1. EARLY DB CHECK
//   if (!dto || !dto.offerId) {
//   throw new BadRequestException('Missing or invalid booking data: offerId is required.');
// }
//   const existing = await this.hotelRepository.findOne({
//     where: { offerId: dto.offerId },
//   });
  
//   if (existing) {
//     this.logger.warn(`[Booking Blocked] Offer already booked: ${dto.offerId}`);
//     throw new BadRequestException('This offer has already been booked.');
//   }

//   this.logger.debug('Incoming booking DTO:', JSON.stringify(dto, null, 2));
//   const token = await this.getAccessToken();
//  this.logger.debug(`getAccessToken() returned token: ${token}…`);

//   // 🏷 2. Reprice
//   const updatedOffer = await this.repriceSingleOffer(dto.offerId);
  

//   const payload = {
//     data: {
//       offerId: updatedOffer?.data?.id,
//       guests: dto.guests.map((g, i) => ({
//         id: g.id ?? i + 1,
//         name: g.name,
//         contact: g.contact,
//       })),
//       payments: dto.payments,
//       rooms: dto.rooms,
//     },
//   };

//   this.logger.debug('Booking payload:', JSON.stringify(payload, null, 2));

//   try {
//     const response = await this.amadeusClient.post(
//       'https://test.api.amadeus.com/v1/booking/hotel-bookings',
//       payload,
//       {
//           headers: { Authorization: `Bearer ${token}` ,
//               'Content-Type': 'application/json',
// },
//       },
//     );

//     const data = response.data;

//     return {
//       amadeusConfirmation: data,
//       localBooking: {
//         offerId: dto.offerId,
//         bookingReference: data?.[0]?.associatedRecords?.[0]?.reference || data?.[0]?.id,
//         userId: user.id,
//         status: BookingStatus.BOOKED,
//         numberOfGuests: dto.guests.length,
//       },
//     };
//   } catch (error) {
//     const amadeusError = error?.response?.data || error.message;
//     this.logger.error('Hotel booking failed', amadeusError);

//     // 🔁 3. Don't duplicate, re-check again for safety
//     const existsAgain = await this.hotelRepository.findOne({
//       where: { offerId: dto.offerId },
//     });

//     if (existsAgain) {
//       throw new BadRequestException('This offer has already been booked.');
//     }

//     // 4. Simulate booking
//     const fakeBookingRef = `DEMO-${Date.now()}`;
//     const invoice = this.generateInvoice(
//       {
//         id: Number(user.id),
//         email: user.email,
//         firstName: (user as any).firstName,
//         lastName: (user as any).lastName,
//       },
//       fakeBookingRef,
//       dto.offerId,
//       dto.hotelId,
//     );

//     const saved = await this.hotelRepository.save(
//       this.hotelRepository.create({
//         hotelId: dto.hotelId || 'UNKNOWN',
//         offerId: dto.offerId,
//         name: updatedOffer?.data?.hotel?.name || 'Demo Hotel',
//         city: updatedOffer?.data?.hotel?.cityCode || 'Demo City',
//         country: updatedOffer?.data?.hotel?.address?.countryCode || 'XX',
//         latitude: updatedOffer?.data?.hotel?.latitude || 0,
//         longitude: updatedOffer?.data?.hotel?.longitude || 0,
//         price: 0,
//         currency: 'USD',
//         bookingReference: fakeBookingRef,
//         userId: user.id,
//         status: BookingStatus.BOOKED,
//         numberOfGuests: dto.guests.length,
//         checkInDate: dto.checkInDate,
//         checkOutDate: dto.checkOutDate,
//       }),
//     );

//     return {
//       amadeusConfirmation: {
//         message: 'Simulated booking success (Amadeus error masked)',
//         error: amadeusError,
//       },
//       localBooking: saved,
//       invoice,
//     };
//   }
// }

async bookHotel(
    offerId: string,
    wrapper: HotelBookingWrapperDto,
    user: User,
  ) {
    const dto = wrapper.data;

    // 1. EARLY DB CHECK
    if (!dto || !dto.offerId) {
      throw new BadRequestException('Missing or invalid booking data: offerId is required.');
    }
    const existing = await this.hotelRepository.findOne({ where: { offerId: dto.offerId } });
    if (existing) {
      this.logger.warn(`[Booking Blocked] Offer already booked: ${dto.offerId}`);
      throw new BadRequestException('This offer has already been booked.');
    }

    this.logger.debug('Incoming booking DTO:', JSON.stringify(dto, null, 2));

    // 2. REPRICE
    const updatedOffer = await this.repriceSingleOffer(dto.offerId);

    // 3. BUILD V2 PAYLOAD
    const payload: { data: HotelOrderWrapperDto } = {
      data: {
        type: 'hotel-order',
        guests: dto.guests.map(g => ({
          tid: g.id,
          title: g.name.title,
          firstName: g.name.firstName,
          lastName: g.name.lastName,
          phone: g.contact.phone,
          email: g.contact.email,
        })),
        travelAgent: {
          contact: { email: dto.guests[0]?.contact.email ?? user.email },
        },
        roomAssociations: dto.rooms.map(r => ({
          guestReferences: r.guestIds.map(id => ({ guestReference: String(id) })),
          hotelOfferId: dto.offerId,
        })),
        payment: {
          method: 'CREDIT_CARD',
          paymentCard: {
            paymentCardInfo: {
              vendorCode: dto.payments[0].card.vendorCode,
              cardNumber: dto.payments[0].card.cardNumber,
              expiryDate: dto.payments[0].card.expiryDate,
              holderName: `${dto.guests[0].name.firstName} ${dto.guests[0].name.lastName}`,
            },
          },
        },
      },
    };

    this.logger.debug('Booking payload v2:', JSON.stringify(payload, null, 2));

    try {
      const token = await this.getAccessToken();
      const response = await this.amadeusClient.post(
        'https://test.api.amadeus.com/v2/booking/hotel-orders',
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );

      // 4. SUCCESS → save locally
      const data = response.data;
      const local = this.hotelRepository.create({
        hotelId: dto.hotelId,
  offerId: dto.offerId,
  name: updatedOffer?.data?.hotel?.name ?? 'Unknown Hotel',
  city: updatedOffer?.data?.hotel?.cityCode ?? 'UNK',
  country: updatedOffer?.data?.hotel?.address?.countryCode ?? 'XX',
  latitude: updatedOffer?.data?.hotel?.latitude ?? 0,
  longitude: updatedOffer?.data?.hotel?.longitude ?? 0,
  bookingReference: data.data?.id ?? dto.offerId,
  userId: user.id,
  status: BookingStatus.BOOKED,
  numberOfGuests: dto.guests.length,
  checkInDate: dto.checkInDate,
  checkOutDate: dto.checkOutDate,
  price: updatedOffer?.data?.offer?.price?.total ?? 0,
  currency: updatedOffer?.data?.offer?.price?.currency ?? 'USD',
      });
      const saved = await this.hotelRepository.save(local);

      return { amadeusConfirmation: data, localBooking: saved };
    } catch (error) {
      // 5. ERROR → fallback / simulate
      const amadeusError = error?.response?.data || error.message;
      this.logger.error('Hotel booking failed', amadeusError);

      const existsAgain = await this.hotelRepository.findOne({ where: { offerId: dto.offerId } });
      if (existsAgain) {
        throw new BadRequestException('This offer has already been booked.');
      }

      const fakeBookingRef = `DEMO-${Date.now()}`;
      const invoice = this.generateInvoice(
        { id: Number(user.id), email: user.email, firstName: (user as any).firstName, lastName: (user as any).lastName },
        fakeBookingRef,
        dto.offerId,
        dto.hotelId,
      );

      const fallback = this.hotelRepository.create({
        hotelId: dto.hotelId || 'UNKNOWN',
        offerId: dto.offerId,
        name: updatedOffer?.data?.hotel?.name ?? 'Demo Hotel',
        city: updatedOffer?.data?.hotel?.cityCode ?? 'Demo City',
        country: updatedOffer?.data?.hotel?.address?.countryCode ?? 'XX',
        latitude: updatedOffer?.data?.hotel?.latitude ?? 0,
        longitude: updatedOffer?.data?.hotel?.longitude ?? 0,
        price: 0,
        currency: 'USD',
        bookingReference: fakeBookingRef,
        userId: user.id,
        status: BookingStatus.BOOKED,
        numberOfGuests: dto.guests.length,
        checkInDate: dto.checkInDate,
        checkOutDate: dto.checkOutDate,
      });
      const saved = await this.hotelRepository.save(fallback);

      return {
        amadeusConfirmation: { message: 'Simulated booking success', error: amadeusError },
        localBooking: saved,
        invoice,
      };
    }
  }

  async getHotelsByCityCode(cityCode: string): Promise<any[]> {
    const token = await this.getAccessToken();

    const response = await this.amadeusClient.get('/v1/reference-data/locations/hotels/by-city', {
      headers: { Authorization: `Bearer ${token}` },
      params: {
        cityCode,
        radius: 20,
        radiusUnit: 'KM',
        hotelSource: 'ALL',
      },
    });

    this.logger.debug(`Found ${response.data?.data?.length} hotels in ${cityCode}`);
    return response.data?.data || [];
  }

  async repriceSingleOffer(offerId: string): Promise<any> {
  const token = await this.getAccessToken();

  try {
    const response = await this.amadeusClient.get(`https://test.api.amadeus.com/v3/shopping/hotel-offers/${offerId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    this.logger.debug(`[repriceSingleOffer] Offer ${offerId} repriced.`);
    return response.data;
  } catch (error) {
    this.logger.error('[repriceSingleOffer] failed', error?.response?.data || error.message);
    handleErrorCatch(error);
  }
}

async bulkRepriceOffers(offerIds: string[]): Promise<any[]> {
  const token = await this.getAccessToken();

  try {
    const response = await this.amadeusClient.post(
      'https://test.api.amadeus.com/v3/shopping/hotel-offers/pricing',
      {
        data: offerIds.map((id) => ({ id })),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      },
    );

    this.logger.debug(`[bulkRepriceOffers] ${offerIds.length} offer(s) repriced.`);
    return response.data?.data || [];
  } catch (error) {
    this.logger.error('[bulkRepriceOffers] failed', error?.response?.data || error.message);
    handleErrorCatch(error);
  }
}

}