import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelSearchResult } from '../dto/hotel-booking-type';

@Injectable()
export class TrawexHotelsService {
  private readonly logger = new Logger(TrawexHotelsService.name);

  constructor(
    @Inject('FALLBACK_CLIENT') private readonly http: AxiosInstance,
  ) {}

  private readonly authParams = {
    user_id: 'withinafrica_testAPI',
    user_password: 'withinafricaTest@2025',
    access: 'Test',
    ip_address: '102.88.111.85',
  };

  private mapRoomsToOccupancy(rooms: HotelSearchDto['rooms']): any[] {
    return rooms.map((room, index) => ({
      room_no: index + 1,
      adult: room.adults,
      child: room.children,
      child_age: room.childAges || [],
    }));
  }

  async searchHotels(
    dto: HotelSearchDto,
  ): Promise<{ hotels: HotelSearchResult[]; total: number; message?: string }> {
    try {
      this.logger.debug(`Trawex Search initiated for ${dto.city_name}, ${dto.country_name}`);

      const payload = {
        ...this.authParams,
        checkin: dto.checkInDate,
        checkout: dto.checkOutDate,
        city_name: dto.city_name,
        country_name: dto.country_name,
        radius: dto.radius || 20,
        requiredCurrency: 'USD',
        nationality: 'US',
        hotelCodes: [],
        maxResult: dto.size || 10,
        latitude: 0,
        longitude: 0,
        occupancy: this.mapRoomsToOccupancy(dto.rooms),
      };

      this.logger.verbose(`[Trawex] Payload sent: ${JSON.stringify(payload)}`);

      const { data } = await this.http.post('/hotel_trawexv6/hotel_search', payload);

      this.logger.verbose(`[Trawex] Raw response received`);

      const hotels: HotelSearchResult[] = (data.itineraries || []).map((hotel) => {
        const parsedHotel = {
          hotelId: hotel.hotelId,
          name: hotel.hotelName || 'Unnamed Hotel',
          city: hotel.city || '',
          country: hotel.country || '',
          address: hotel.address || '',
          latitude: parseFloat(hotel.latitude || '0'),
          longitude: parseFloat(hotel.longitude || '0'),
          rating: hotel.hotelRating || 0,
          price: hotel.total || 0,
          currency: hotel.currency || 'USD',
          amenities: hotel.facilities || [],
          imageUrl: hotel.thumbNailUrl || '',
        };
        this.logger.debug(`[Trawex] Parsed hotel: ${parsedHotel.name}`);
        return parsedHotel;
      });

      this.logger.log(`Trawex returned ${hotels.length} hotels`);

      return {
        hotels,
        total: data.status?.totalResults || hotels.length,
        message: 'Trawex hotels fetched successfully',
      };
    } catch (error) {
      const errorMsg = error?.response?.data || error.message || 'Unknown error';
      this.logger.error('Trawex searchHotels failed', errorMsg);
      return {
        hotels: [],
        total: 0,
        message: 'Trawex hotel search failed',
      };
    }
  }
}
