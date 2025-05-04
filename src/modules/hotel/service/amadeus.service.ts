// src/hotels/service/amadeus.service.ts

import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelSearchResult } from '../dto/hotel-search.dto';
import { AmadeusEndpoints } from 'src/libs/common/constants';

@Injectable()
export class AmadeusService {
  private readonly logger = new Logger(AmadeusService.name);

  async searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]> {
    const { destination, checkInDate, checkOutDate, guests } = payload;

    const hotelResponse = await axios.get(`${Config.AMADEUS_BASE_URL}${AmadeusEndpoints.HOTEL_OFFERS}`, {
      params: { cityCode: destination, checkInDate, checkOutDate, adults: guests },
      headers: { Authorization: `Bearer ${Config.AMADEUS_API_KEY}` },
    });

    const hotels = hotelResponse.data.data;
    const hotelIds = hotels.map((h: any) => h.hotel.hotelId).join(',');

    let ratingsMap: Record<string, number> = {};
    try {
      const ratingsResponse = await axios.get(`${Config.AMADEUS_BASE_URL}${AmadeusEndpoints.HOTEL_RATINGS}`, {
        params: { hotelIds },
        headers: { Authorization: `Bearer ${Config.AMADEUS_API_KEY}` },
      });

      for (const r of ratingsResponse.data.data) {
        ratingsMap[r.hotelId] = r.overallRating;
      }
    } catch (error) {
      this.logger.warn('Failed to fetch hotel ratings from Amadeus', error);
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
  }
}
