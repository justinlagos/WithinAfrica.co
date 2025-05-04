// src/hotels/service/hotelbeds.service.ts

import { Injectable, Logger } from '@nestjs/common';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelSearchResult } from '../dto/hotel-search.dto';

@Injectable()
export class HotelbedsService {
  private readonly logger = new Logger(HotelbedsService.name);

  async searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]> {
    // Placeholder — real API logic should be added here
    this.logger.warn('Using mocked Hotelbeds response');
    return [
      {
        id: 'H123',
        name: 'Mocked Hotelbeds Hotel',
        city: payload.destination,
        country: 'XX',
        latitude: 0,
        longitude: 0,
        price: 120,
        currency: 'USD',
        rating: 4.2,
        amenities: ['WiFi', 'Pool'],
      },
    ];
  }
}
