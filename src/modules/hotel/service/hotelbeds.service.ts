// src/hotels/service/hotelbeds.service.ts

import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { HotelSearchDto, HotelSearchResult } from '../dto/hotel-search.dto';
import { handleErrorCatch } from 'src/libs/common/helpers/util';

@Injectable()
export class HotelbedsService {
  private readonly logger = new Logger(HotelbedsService.name);

  async searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]> {
    const { destination, checkInDate, checkOutDate, guests } = payload;
    
    this.logger.debug('Hotelbeds Auth Header:', {
      key: Config.HOTELBEDS_API_KEY,
      secret: Config.HOTELBEDS_SHARED_SECRET,
      header: Buffer.from(`${Config.HOTELBEDS_API_KEY}:${Config.HOTELBEDS_SHARED_SECRET}`).toString('base64'),
    });

    try {
      const response = await axios.get(`${Config.HOTELBEDS_BASE_URL}/hotel-api/1.0/hotels`, {
        params: {
          destination,
          checkIn: checkInDate,
          checkOut: checkOutDate,
          occupancies: JSON.stringify([{ adults: guests, rooms: 1 }]),
        },
        headers: {
          Authorization:
            'Basic ' +
            Buffer.from(`${Config.HOTELBEDS_API_KEY}:${Config.HOTELBEDS_SHARED_SECRET}`).toString('base64'),
          Accept: 'application/json',
        },
      });

      const hotels = response.data?.hotels || [];

      return hotels.map((hotel: any): HotelSearchResult => ({
        id: hotel.code?.toString() || '',
        name: hotel.name?.content || 'Unnamed Hotel',
        city: hotel.city?.content || destination,
        country: hotel.country?.content || '',
        latitude: hotel.coordinates?.latitude || 0,
        longitude: hotel.coordinates?.longitude || 0,
        price: hotel.minRate || 0,
        currency: hotel.currency || 'USD',
        rating: parseFloat(hotel.categoryCode) || 0,
        amenities: hotel.facilities?.map((f: any) => f.description?.content) || [],
      }));
    } catch (error) {
      this.logger.error('❌ Hotelbeds API error:', error?.response?.data || error.message);
      handleErrorCatch(error);
      return [];
    }
  }
}
