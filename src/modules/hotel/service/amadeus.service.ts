import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { Config } from 'src/config';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { AmadeusEndpoints } from 'src/libs/common/constants';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import {HotelSearchDto} from '../dto/hotel-search.dto'
@Injectable()
export class AmadeusService {
  private readonly logger = new Logger(AmadeusService.name);
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  constructor(
    @Inject('AMADEUS_CLIENT') private readonly amadeusClient: AxiosInstance,
  ) {}

  private async getAccessToken(): Promise<string> {
    this.logger.debug(`Amadeus client ID: "${Config.AMADEUS_CLIENT_ID}"`);
    this.logger.debug(`Amadeus client secret length: ${Config.AMADEUS_CLIENT_SECRET.length}`);

    const now = Date.now();
    if (this.accessToken && this.tokenExpiry > now) return this.accessToken;

    try {
      const params = new URLSearchParams();
      params.append('grant_type', 'client_credentials');
      params.append('client_id', Config.AMADEUS_CLIENT_ID);
      params.append('client_secret', Config.AMADEUS_CLIENT_SECRET);

      const response = await this.amadeusClient.post(
        '/v1/security/oauth2/token',
        params,
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        },
      );

      this.accessToken = response.data.access_token;
      this.tokenExpiry = now + response.data.expires_in * 1000;
      return this.accessToken;
    } catch (error) {
      this.logger.error('Failed to get Amadeus access token:', error?.response?.data || error.message);
      handleErrorCatch(error);
      throw new Error('Amadeus token fetch failed');
    }
  }

  async searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]> {
    try {
      const token = await this.getAccessToken();
      const { destination, checkInDate, checkOutDate, guests } = payload;

      const hotelResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_OFFERS, {
        params: { cityCode: destination, checkInDate, checkOutDate, adults: guests },
        headers: { Authorization: `Bearer ${token}` },
      });

      const hotels = hotelResponse.data.data || [];
      const hotelIds = hotels.map((h: any) => h.hotel.hotelId).join(',');

      const ratingsMap: Record<string, number> = {};

      try {
        const ratingsResponse = await this.amadeusClient.get(AmadeusEndpoints.HOTEL_RATINGS, {
          params: { hotelIds },
          headers: { Authorization: `Bearer ${token}` },
        });

        for (const r of ratingsResponse.data.data || []) {
          ratingsMap[r.hotelId] = r.overallRating;
        }
      } catch (ratingsError) {
        this.logger.warn('Failed to fetch hotel ratings:', ratingsError?.response?.data || ratingsError.message);
      }

      return hotels.map((item: any) => ({
        id: item.hotel.hotelId,
        name: item.hotel.name,
        city: item.hotel.cityCode,
        country: item.hotel.address?.countryCode || '',
        latitude: item.hotel.latitude || item.hotel.geoCode?.latitude,
        longitude: item.hotel.longitude || item.hotel.geoCode?.longitude,
        price: parseFloat(item.offers[0].price.total),
        currency: item.offers[0].price.currency,
        rating: ratingsMap[item.hotel.hotelId] || 0,
        amenities: [],
      }));
    } catch (mainError) {
      this.logger.error('Amadeus hotel search failed:', mainError?.response?.data || mainError.message);
      handleErrorCatch(mainError);
    }
  }
}
