import { Injectable, Logger } from '@nestjs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { Hotel } from '../entity/hotel.entity';
import { HotelRepository } from '../repository/hotels.repository';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { AmadeusService } from './amadeus.service';
import { HotelbedsService } from './hotelbeds.service';
import { HotelSearchResult, HotelBookingDto } from '../dto/hotel-booking-type';
import { User } from 'src/modules/auth/entity/user.entity';
import { BookingStatus } from 'src/libs/common';

@Injectable()
export class HotelsService implements BaseService<Hotel> {
  private readonly logger = new Logger(HotelsService.name);

  constructor(
    private readonly hotelRepository: HotelRepository,
    private readonly amadeusService: AmadeusService,
    private readonly hotelbedsService: HotelbedsService,
  ) {}

  async create(entity: Hotel): Promise<Hotel> {
    try {
      const hotel = this.hotelRepository.create(entity);
      return await this.hotelRepository.save(hotel);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findAll(): Promise<Hotel[]> {
    try {
      return await this.hotelRepository.findAll();
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async update(id: string, entity: Partial<Hotel>): Promise<Hotel> {
    try {
      await this.hotelRepository.findOneAndUpdateById(id, entity);
      return await this.findById(id);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.hotelRepository.deleteById(id);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findById(id: string): Promise<Hotel> {
    try {
      const hotel = await this.hotelRepository.findById(id);
      if (!hotel) throw new Error('Hotel not found');
      return hotel;
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findPaginated(query: PaginatedQuery) {
    try {
      return await this.hotelRepository.findPaginated(query);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findByCity(city: string): Promise<Hotel[]> {
    try {
      return await this.hotelRepository.findByCity(city);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async searchHotels(
    dto: HotelSearchDto,
  ): Promise<{ hotels: HotelSearchResult[]; total: number; message?: string }> {
    try {
      // ✅ Auto-resolve to IATA code
      if (
        dto.destination.length !== 3 ||
        dto.destination !== dto.destination.toUpperCase()
      ) {
        this.logger.debug(`Resolving city: ${dto.destination}`);
        const cities = await this.autocompleteCity(dto.destination);

        if (!cities.length) {
          throw new Error(`Invalid city name: ${dto.destination}`);
        }

        dto.destination = cities[0].iataCode;
        (dto as any).resolvedCityName = cities[0].name;
      }

      const result = await this.amadeusService.searchHotels(dto);

      if (!Array.isArray(result.hotels)) {
        this.logger.warn('searchHotels: Received invalid hotels array');
        return {
          hotels: [],
          total: 0,
          message: 'Invalid hotel data format',
        };
      }

      if (result.hotels.length === 0) {
        const displayName = (dto as any).resolvedCityName || dto.destination;
        const updatedMessage =
          result.message?.replace(dto.destination, displayName) ||
          `No hotels found in ${displayName}`;

        return {
          ...result,
          message: updatedMessage,
        };
      }

      return result;
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async bookHotel(hotel: Partial<Hotel>): Promise<Hotel> {
    try {
      const entity = this.hotelRepository.create({
        hotelId: hotel.hotelId,
        name: hotel.name,
        city: hotel.city,
        country: hotel.country || '',
        checkInDate: hotel.checkInDate,
        checkOutDate: hotel.checkOutDate,
        userId: hotel.userId,
        numberOfGuests: hotel.numberOfGuests,
        roomType: hotel.roomType || '',
        bookingReference: hotel.bookingReference || '',
        status: BookingStatus.BOOKED,
        isWishlisted: false,
        price: hotel.price || 0,
        currency: hotel.currency || '',
        rating: hotel.rating || 0,
        amenities: hotel.amenities || [],
        latitude: hotel.latitude || null,
        longitude: hotel.longitude || null,
      });

      return await this.hotelRepository.save(entity);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getBookingsByUser(userId: string, query: PaginatedQuery) {
    try {
      return await this.hotelRepository.findPaginated({
        ...query,
        filterBy: 'userId',
        filter: userId,
      });
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async cancelBooking(id: string, userId: string): Promise<Hotel> {
    try {
      const booking = await this.hotelRepository.findById(id);
      if (!booking || booking.userId !== userId) {
        throw new Error('Booking not found or access denied');
      }

      const today = new Date();
      const checkIn = new Date(booking.checkInDate);
      if (checkIn <= today) {
        throw new Error('Cannot cancel bookings on or after check-in date');
      }

      booking.status = BookingStatus.CANCELLED;
      return await this.hotelRepository.save(booking);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async autocompleteCity(keyword: string) {
    this.logger.debug(`📥 Autocomplete triggered for keyword: "${keyword}"`);
    try {
      const rawCities = await this.amadeusService.getCitiesByKeyword(keyword);
      return rawCities.map((city) => ({
        name: city.name,
        iataCode: city.iataCode,
        countryCode: city.address?.countryCode || '',
      }));
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getCitySuggestions(keyword: string) {
    this.logger.debug(`Autocomplete list requested for keyword: "${keyword}"`);
    try {
      const cities = await this.amadeusService.getCitiesByKeyword(keyword);
      return cities.map((city) => ({
        name: city.name,
        iataCode: city.iataCode,
        countryCode: city.address?.countryCode || '',
      }));
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getHotelDetailsById(hotelId: string) {
    try {
      const [detailsResponse, ratingsResponse] = await Promise.all([
        this.amadeusService.getHotelById(hotelId),
        this.amadeusService.getHotelRating(hotelId),
      ]);

      const hotel = detailsResponse?.[0];
      const rating = ratingsResponse?.[0];

      return {
        hotelId: hotel.hotelId,
        name: hotel.name,
        address: hotel.address,
        geoCode: hotel.geoCode,
        rating: rating?.overallRating || 0,
        sentiments: rating?.sentiments || {},
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getHotelRooms(
    hotelId: string,
    query: {
      checkInDate: string;
      checkOutDate: string;
      adults: number;
      children?: number;
    },
  ): Promise<any> {
    this.logger.debug(`[HotelsService] getHotelRooms for ${hotelId}`);
    try {
      const rooms = await this.amadeusService.getHotelOffersById(
        hotelId,
        query,
      );
      if (rooms?.length) return rooms;
    } catch (error) {
      this.logger.error('[HotelsService] getHotelRooms failed', error);
      throw error;
    }
  }

  async bookHotelOffer(offerId: string, dto: HotelBookingDto, user: User) {
    try {
      const { amadeusConfirmation, localBooking } =
        await this.amadeusService.bookHotel(offerId, dto, user);

      const saved = await this.hotelRepository.save(
        this.hotelRepository.create(localBooking),
      );

      return {
        message: 'Hotel booked and saved locally',
        confirmation: amadeusConfirmation,
        local: saved,
      };
    } catch (error) {
      this.logger.error(
        '❌ Booking failed',
        error?.response?.data || error.message,
      );
      handleErrorCatch(error);
    }
  }

  async getRawHotelsByCity(cityCode: string) {
    try {
      const hotels = await this.amadeusService.getHotelsByCityCode(cityCode);
      return hotels.map((hotel) => ({
        hotelId: hotel.hotelId,
        name: hotel.name,
        latitude: hotel.geoCode?.latitude,
        longitude: hotel.geoCode?.longitude,
      }));
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
