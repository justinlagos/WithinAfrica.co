import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { Config } from 'src/config';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { AmadeusEndpoints } from 'src/libs/common/constants';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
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

      const allHotelsInCity = cityResponse.data?.data || [];
      const total = allHotelsInCity.length;

      if (!total) {
        this.logger.warn(`No hotels found for city: ${destination}`);
        return { hotels: [], total: 0 };
      }

      const offset = (page - 1) * size;
      const paginated = allHotelsInCity.slice(offset, offset + size);
      const paginatedHotelIds = paginated.map((h: any) => h.hotelId);

      this.logger.debug(
        `Found ${total} hotels, paginating ${paginatedHotelIds.length} hotels...`,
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
          'Offer fetch failed. Falling back to hotel list.',
          offerError?.response?.data || offerError.message,
        );
      }

      const ratingsMap: Record<string, number> = {};
      try {
        const ratedHotelIds = hotels
          .slice(0, 20)
          .map((h) => h.hotel?.hotelId)
          .filter(Boolean)
          .join(',');
        if (ratedHotelIds) {
          const ratingsResponse = await this.amadeusClient.get(
            AmadeusEndpoints.HOTEL_RATINGS,
            {
              params: { hotelIds: ratedHotelIds },
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
                'Content-Type': 'application/json',
              },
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

      // If no offers found
      if (!hotels.length) {
        this.logger.warn(`No hotels with offers found in ${destination}`);
        const fallbackHotels = paginated.map((item: any) => ({
          id: item.hotelId,
          name: item.name?.label || '',
          city: destination,
          country: '',
          latitude: item.geoCode?.latitude || null,
          longitude: item.geoCode?.longitude || null,
          price: 0,
          currency: '',
          rating: 0,
          amenities: [],
        }));

        return {
          hotels: fallbackHotels,
          total,
          message: `No hotel with offer found in ${destination}`,
        };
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
        }));

      this.logger.debug(
        `Mapped ${result.length} final hotel result(s) from offers.`,
      );

      return {
        hotels: result,
        total,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getCitiesByKeyword(keyword: string) {
    try {
      const token = await this.getAccessToken();
      const response = await this.amadeusClient.get(
        'https://test.api.amadeus.com/v1/reference-data/locations/cities',
        {
          params: { keyword, max: 5 },
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      this.logger.debug('Full city API response:', response.data);
      return response.data?.data || [];
    } catch (error) {
      this.logger.error(
        'City autocomplete failed:',
        error?.response?.data || error.message,
      );
      handleErrorCatch(error);
    }
  }
}
