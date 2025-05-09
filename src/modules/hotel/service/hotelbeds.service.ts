import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { HotelSearchDto } from '../dto/hotel-search.dto';
@Injectable()
export class HotelbedsService {
  private readonly logger = new Logger(HotelbedsService.name);

  constructor(
    @Inject('HOTELBEDS_CLIENT') private readonly http: AxiosInstance,
  ) {}

  async searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]> {
    const { destination, checkInDate, checkOutDate, guests } = payload;

    try {
      const response = await this.http.get('/hotel-api/1.0/hotels', {
        params: {
          destination,
          checkIn: checkInDate,
          checkOut: checkOutDate,
          occupancies: JSON.stringify([{ adults: guests, rooms: 1 }]),
        },
      });

      const hotels = response.data?.hotels || [];

      return hotels.map(
        (hotel: any): HotelSearchResult => ({
          id: hotel.code?.toString() || '',
          name: hotel.name?.content || 'Unnamed Hotel',
          city: hotel.city?.content || destination,
          country: hotel.country?.content || '',
          latitude: hotel.coordinates?.latitude || 0,
          longitude: hotel.coordinates?.longitude || 0,
          price: hotel.minRate || 0,
          currency: hotel.currency || 'USD',
          rating: parseFloat(hotel.categoryCode) || 0,
          amenities:
            hotel.facilities?.map((f: any) => f.description?.content) || [],
        }),
      );
    } catch (error) {
      this.logger.error(
        'Hotelbeds API failed:',
        error?.response?.data || error.message,
      );
      handleErrorCatch(error);
      throw new Error('Hotelbeds search failed');
    }
  }
}
