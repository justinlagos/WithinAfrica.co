import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { Config } from 'src/config';
import { AmadeusEndpoints } from 'src/libs/common/constants';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { HotelSearchDto } from '../dto/hotel-search.dto';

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
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        },
      );

      this.accessToken = response.data.access_token;
      this.tokenExpiry = now + response.data.expires_in * 1000;
      this.logger.debug('✅ Amadeus access token acquired');
      return this.accessToken;
    } catch (error) {
<<<<<<<<< Temporary merge branch 1
      this.logger.error(
        '❌ Token acquisition failed',
        error?.response?.data || error.message,
      );
=========
      this.logger.error('Token acquisition failed', error?.response?.data || error.message);
>>>>>>>>> Temporary merge branch 2
      handleErrorCatch(error);
    }
  }

  async searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]> {
    try {
      const token = await this.getAccessToken();
      const { destination, checkInDate, checkOutDate, guests } = payload;

      this.logger.debug(
        `🔍 Searching hotels for cityCode=${destination}, checkIn=${checkInDate}, checkOut=${checkOutDate}, guests=${guests}`,
      );

<<<<<<<<< Temporary merge branch 1
      // Get hotels in city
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
=========
      // Fetch all hotels in the city
      const cityResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_BY_CITY, {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          cityCode: destination,
          radius: payload.radius || 10,
          radiusUnit: 'KM',
          hotelSource: 'ALL',
>>>>>>>>> Temporary merge branch 2
        },
      );

      const allHotelsInCity = cityResponse.data?.data || [];
      const total = allHotelsInCity.length;

<<<<<<<<< Temporary merge branch 1
      if (!hotelIds.length)
        throw new Error('No hotels found for the specified city.');
=========
      if (!total) throw new Error('No hotels found for the specified city.');
>>>>>>>>> Temporary merge branch 2

      this.logger.debug(`🏨 Found ${hotelIds.length} hotelIds in city:`);
      this.logger.debug(hotelIds);

      // Try to get hotel offers
      let hotels: any[] = [];
      try {
<<<<<<<<< Temporary merge branch 1
        const offersResponse = await this.amadeusClient.get(
          AmadeusEndpoints.HOTEL_OFFERS,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: {
              hotelIds: hotelIds.join(','),
              checkInDate,
              checkOutDate,
              adults: guests,
            },
=========
        const offersResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_OFFERS, {
          headers: { Authorization: `Bearer ${token}` },
          params: {
            hotelIds: paginatedHotelIds.join(','),
            checkInDate,
            checkOutDate,
            adults: guests,
>>>>>>>>> Temporary merge branch 2
          },
        );

        hotels = offersResponse.data?.data || [];
        this.logger.debug(`💰 Offers received for ${hotels.length} hotels.`);
      } catch (offerError) {
<<<<<<<<< Temporary merge branch 1
        this.logger.warn(
          '💰 Offer fetch failed. Falling back to city listings.',
          offerError?.response?.data || offerError.message,
        );
      }

      // If no offers, fallback to showing hotels only
      if (!hotels.length) {
        this.logger.debug(
          '📭 No offers available. Returning fallback hotel list.',
        );
        return hotelsInCity.map((hotel: any) => ({
          id: hotel.hotelId,
          name: hotel.name,
          city: hotel.iataCode,
          country: hotel.address?.countryCode || '',
          latitude: hotel.geoCode?.latitude,
          longitude: hotel.geoCode?.longitude,
          price: null,
          currency: null,
          rating: null,
          amenities: [],
          note: 'No availability for selected dates',
        }));
      }

      // ratings fetch
      const ratingsMap: Record<string, number> = {};
      try {
        const ratingsResponse = await this.amadeusClient.get(
          AmadeusEndpoints.HOTEL_RATINGS,
          {
            params: { hotelIds: hotelIds.join(',') },
            headers: { Authorization: `Bearer ${token}` },
          },
        );
=========
        this.logger.warn('💰 Offer fetch failed. Falling back to hotel list.', offerError?.response?.data || offerError.message);
      }

      // Prepare rating map
      let ratingsMap: Record<string, number> = {};
      try {
        const ratedHotelIds = hotels.slice(0, 20).map(h => h.hotel?.hotelId).filter(Boolean).join(',');
        if (ratedHotelIds) {
          const ratingsResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_RATINGS, {
            params: { hotelIds: ratedHotelIds },
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
          });
>>>>>>>>> Temporary merge branch 2

          for (const r of ratingsResponse.data?.data || []) {
            ratingsMap[r.hotelId] = r.overallRating;
          }
        }
      } catch (ratingsError) {
        this.logger.warn(
          '⚠️ Hotel ratings fetch failed:',
          ratingsError?.response?.data || ratingsError.message,
        );
      }

      // Format successful hotel list
      return hotels.map((item: any) => ({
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
      }));
    } catch (error) {
<<<<<<<<< Temporary merge branch 1
      this.logger.error(
        '❌ Amadeus hotel search failed:',
        error?.response?.data || error.message,
      );
=========
      this.logger.error('Amadeus hotel search failed:', error?.response?.data || error.message);
      handleErrorCatch(error);
    }
  }

  async getCitiesByKeyword(keyword: string) {
    try {
      const token = await this.getAccessToken();
      const response = await this.amadeusClient.get('https://test.api.amadeus.com/v1/reference-data/locations/cities', {
        params: {
          keyword,
          max: 5,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      this.logger.debug('📍 Full city API response:', response.data);
      return response.data?.data || [];
    } catch (error) {
      this.logger.error('City autocomplete failed:', error?.response?.data || error.message);
>>>>>>>>> Temporary merge branch 2
      handleErrorCatch(error);
    }
  }
}