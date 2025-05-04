// src/hotels/service/amadeus.service.ts

import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { HotelSearchDto, HotelSearchResult } from '../dto/hotel-search.dto';
import { AmadeusEndpoints } from 'src/libs/common/constants';
import { handleErrorCatch } from 'src/libs/common/helpers/util';

@Injectable()
export class AmadeusService {
  private readonly logger = new Logger(AmadeusService.name);
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  private async getAccessToken(): Promise<string> {
    const now = Date.now();
    if (this.accessToken && this.tokenExpiry > now) {
      return this.accessToken;
    }

    try {
      const response = await axios.post(
        `${Config.AMADEUS_BASE_URL}/v1/security/oauth2/token`,
        new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: Config.AMADEUS_CLIENT_ID,
          client_secret: Config.AMADEUS_CLIENT_SECRET,
        }),
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        },
      );

      this.accessToken = response.data.access_token;
      this.tokenExpiry = now + response.data.expires_in * 1000;
      return this.accessToken;
    } catch (error) {
      this.logger.error('❌ Failed to get Amadeus access token:', error?.response?.data || error.message);
      handleErrorCatch(error);
      throw new Error('Amadeus token fetch failed');
    }
  }

  async searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]> {
    try {
      const token = await this.getAccessToken();
      const { destination, checkInDate, checkOutDate, guests } = payload;

      const hotelResponse = await axios.get(
        `${Config.AMADEUS_BASE_URL}${AmadeusEndpoints.HOTEL_OFFERS}`,
        {
          params: {
            cityCode: destination,
            checkInDate,
            checkOutDate,
            adults: guests,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const hotels = hotelResponse.data.data || [];
      const hotelIds = hotels.map((h: any) => h.hotel.hotelId).join(',');

      let ratingsMap: Record<string, number> = {};

      try {
        const ratingsResponse = await axios.get(
          `${Config.AMADEUS_BASE_URL}${AmadeusEndpoints.HOTEL_RATINGS}`,
          {
            params: { hotelIds },
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        for (const r of ratingsResponse.data.data || []) {
          ratingsMap[r.hotelId] = r.overallRating;
        }
      } catch (ratingsError) {
        this.logger.warn('⚠️ Failed to fetch hotel ratings from Amadeus:', ratingsError?.response?.data || ratingsError.message);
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
        amenities: [], // Can be populated later
      }));
    } catch (mainError) {
      this.logger.error('❌ Amadeus hotel search failed:', mainError?.response?.data || mainError.message);
      handleErrorCatch(mainError);
      return [];
    }
  }
}
