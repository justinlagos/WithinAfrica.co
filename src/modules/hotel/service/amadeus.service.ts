import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { Config } from 'src/config';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelBookingDto, HotelSearchResult } from '../dto/hotel-booking-type';
import {
  AmadeusEndpoints,
  BookingStatus,
} from 'src/libs/common/constants/constants';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { User } from 'src/modules/auth/entity/user.entity';
import { AFRICAN_COUNTRY_CODES } from 'src/libs/common/countries/countries';
@Injectable()
export class AmadeusService {
  private readonly logger = new Logger(AmadeusService.name);
  private accessToken: string | null = null;
  private tokenExpiry = 0;

  constructor(
    @Inject('AMADEUS_CLIENT') private readonly amadeusClient: AxiosInstance,
  ) {}

  private async getAccessToken(): Promise<string> {
    const now = Date.now();
    if (this.accessToken && this.tokenExpiry > now) return this.accessToken;

    try {
      const params = new URLSearchParams();
      params.append('grant_type', 'client_credentials');
      params.append('client_id', Config.AMADEUS_CLIENT_ID);
      params.append('client_secret', Config.AMADEUS_CLIENT_SECRET);

      const response = await this.amadeusClient.post(
        '/v1/security/oauth2/token',
        params.toString(),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
      );

      this.accessToken = response.data.access_token;
      this.tokenExpiry = now + response.data.expires_in * 1000;
      this.logger.debug('Amadeus access token acquired');
      return this.accessToken;
    } catch (error) {
      this.logger.error(
        'Token acquisition failed',
        error?.response?.data || error.message,
      );
      handleErrorCatch(error);
    }
  }

  async searchHotels(
    payload: HotelSearchDto,
  ): Promise<{ hotels: HotelSearchResult[]; total: number; message?: string }> {
    try {
      const token = await this.getAccessToken();
      const {
        destination,
        checkInDate,
        checkOutDate,
        guests,
        page = 1,
        size = 10,
      } = payload;

      this.logger.debug(
        `Searching hotels for cityCode=${destination}, checkIn=${checkInDate}, checkOut=${checkOutDate}, guests=${guests}`,
      );

      let allHotelsInCity: any[] = [];
      let total = 0;

      try {
        const cityResponse = await this.amadeusClient.get(
          AmadeusEndpoints.HOTEL_BY_CITY,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: {
              cityCode: destination,
              radius: payload.radius || 10,
              radiusUnit: 'KM',
              hotelSource: 'ALL',
            },
          },
        );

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
        return {
          hotels: [],
          total,
          message: `No valid hotels found in ${destination}`,
        };
      }

      this.logger.debug(
        `Found ${total} hotels, using ${paginatedHotelIds.length} valid IDs...`,
      );

      let hotels: any[] = [];
      try {
        const offersResponse = await this.amadeusClient.get(
          AmadeusEndpoints.HOTEL_OFFERS,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: {
              hotelIds: paginatedHotelIds.join(','),
              checkInDate,
              checkOutDate,
              adults: guests,
            },
          },
        );

        hotels = offersResponse.data?.data || [];
        this.logger.debug(`Offers received for ${hotels.length} hotels.`);
      } catch (offerError) {
        this.logger.warn(
          'Offer fetch failed. Returning empty result.',
          offerError?.response?.data || offerError.message,
        );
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
          );

          for (const r of ratingsResponse.data?.data || []) {
            ratingsMap[r.hotelId] = r.overallRating;
          }
        }
      } catch (ratingsError) {
        this.logger.warn(
          'Hotel ratings fetch failed:',
          ratingsError?.response?.data || ratingsError.message,
        );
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

      this.logger.debug(
        `Mapped ${result.length} final hotel result(s) from offers.`,
      );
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
      '/v2/e-reputation/hotel-sentiments', 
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
      this.logger.error(
        'City autocomplete failed:',
        error?.response?.data || error.message,
      );
      handleErrorCatch(error);
    }
  }
  async getHotelById(hotelId: string) {
    const token = await this.getAccessToken();
    const response = await this.amadeusClient.get(
      '/v1/reference-data/locations/hotels/by-hotels',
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
        '/v3/shopping/hotel-offers',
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

  async bookHotel(offerId: string, dto: HotelBookingDto, user: User) {
    const token = await this.getAccessToken();

    const payload = {
      data: {
        offerId,
        guests: [
          {
            name: {
              title: 'MR',
              firstName: dto.guestFirstName,
              lastName: dto.guestLastName,
            },
            contact: {
              phone: dto.phone || '+2340000000000',
              email: dto.guestEmail,
            },
          },
        ],
        payments: [
          {
            method: dto.cardType,
            card: {
              vendorCode: 'VI',
              cardNumber: dto.cardNumber,
              expiryDate: `${dto.cardExpiryYear}-${dto.cardExpiryMonth}`,
              holderName: dto.cardHolderName,
            },
          },
        ],
      },
    };

    try {
      const response = await this.amadeusClient.post(
        '/v1/booking/hotel-bookings',
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );

      const data = response.data;

      return {
        amadeusConfirmation: data,
        localBooking: {
          hotelId: data.hotel.hotelId,
          name: data.hotel.name,
          city: data.hotel.cityCode,
          country: data.hotel.address?.countryCode || '',
          latitude: data.hotel.geoCode?.latitude,
          longitude: data.hotel.geoCode?.longitude,
          price: parseFloat(data.offers?.[0]?.price?.total || '0'),
          currency: data.offers?.[0]?.price?.currency || 'USD',
          rating: 0,
          amenities: [],
          description: data.hotel.description?.text || '',
          image: '',
          roomType: data.room?.typeEstimated?.category || '',
          checkInDate: data.room?.checkInDate || '',
          checkOutDate: data.room?.checkOutDate || '',
          numberOfGuests: 1,
          bookingReference: data.id,
          userId: user.id,
          status: BookingStatus.BOOKED,
        },
      };
    } catch (error) {
      this.logger.error(
        'Hotel booking failed',
        error?.response?.data || error.message,
      );
      handleErrorCatch(error);
    }
  }

  async getHotelsByCityCode(cityCode: string): Promise<any[]> {
    const token = await this.getAccessToken();

    const response = await this.amadeusClient.get(
      '/v1/reference-data/locations/hotels/by-city',
      {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          cityCode,
          radius: 20,
          radiusUnit: 'KM',
          hotelSource: 'ALL',
        },
      },
    );

    this.logger.debug(
      `Found ${response.data?.data?.length} hotels in ${cityCode}`,
    );
    return response.data?.data || [];
  }
}
