import { Injectable, Logger } from '@nestjs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { Hotel } from '../entity/hotel.entity';
import { HotelRepository } from '../repository/hotels.repository';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { AmadeusService } from './amadeus.service';
import { HotelbedsService } from './hotelbeds.service';
import { HotelSearchResult } from '../dto/hotel-booking-type';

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

  async searchHotels(dto: HotelSearchDto): Promise<{ hotels: HotelSearchResult[]; total: number; message?: string }> {
    try {
      const result = await this.amadeusService.searchHotels(dto);

      if (!Array.isArray(result.hotels)) {
        this.logger.warn('searchHotels: Received invalid hotels array');
        return { hotels: [], total: 0, message: 'Invalid hotel data format' };
      }

      return result;
    } catch (error) {
      handleErrorCatch(error);
      return { hotels: [], total: 0, message: 'Hotel search failed' };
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
        status: 'BOOKED',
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
      booking.status = 'CANCELLED';
      return await this.hotelRepository.save(booking);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async autocompleteCity(keyword: string) {
    this.logger.debug(`📥 Autocomplete triggered for keyword: "${keyword}"`);

    try {
      const rawCities = await this.amadeusService.getCitiesByKeyword(keyword);
      this.logger.debug('Raw autocomplete response:', rawCities);

      const cities = rawCities || [];
      this.logger.debug(`Found ${cities.length} cities for keyword: "${keyword}"`);

      const mapped = cities.map(city => ({
        name: city.name,
        iataCode: city.iataCode,
        countryCode: city.address?.countryCode || '',
      }));

      this.logger.debug('Mapped autocomplete results:', mapped);
      return mapped;
    } catch (error) {
      handleErrorCatch(error);
      return [];
    }
  }

  async getCitySuggestions(keyword: string) {
    this.logger.debug(`Autocomplete list requested for keyword: "${keyword}"`);
    try {
      const cities = await this.amadeusService.getCitiesByKeyword(keyword);
      this.logger.debug(`✅ Found ${cities.length} cities for "${keyword}"`);
      return cities.map(city => ({
        name: city.name,
        iataCode: city.iataCode,
        countryCode: city.address?.countryCode || '',
      }));
    } catch (error) {
      handleErrorCatch(error);
      return [];
    }
  }
}
