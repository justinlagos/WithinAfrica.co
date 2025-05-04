// src/hotels/service/hotels.service.ts

import { Injectable, Logger } from '@nestjs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { Hotel } from '../entity/hotel.entity';
import { HotelRepository } from '../repository/hotels.repository';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { AmadeusService } from './amadeus.service';
import { HotelbedsService } from './hotelbeds.service';

@Injectable()
export class HotelsService implements BaseService<Hotel> {
  private readonly logger = new Logger(HotelsService.name);

  constructor(
    private readonly hotelRepository: HotelRepository,
    private readonly amadeusService: AmadeusService,
    private readonly hotelbedsService: HotelbedsService,
  ) {}

  async create(entity: Hotel): Promise<Hotel | null> {
    try {
      const hotel = this.hotelRepository.create(entity);
      return await this.hotelRepository.save(hotel);
    } catch (error) {
      handleErrorCatch(error);
      return null;
    }
  }

  async findAll(): Promise<Hotel[] | null> {
    try {
      return await this.hotelRepository.findAll();
    } catch (error) {
      handleErrorCatch(error);
      return null;
    }
  }

  async update(id: string, entity: Partial<Hotel>): Promise<Hotel | null> {
    try {
      await this.hotelRepository.findOneAndUpdateById(id, entity);
      return await this.findById(id);
    } catch (error) {
      handleErrorCatch(error);
      return null;
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.hotelRepository.deleteById(id);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findById(id: string): Promise<Hotel | null> {
    try {
      return await this.hotelRepository.findById(id);
    } catch (error) {
      handleErrorCatch(error);
      return null;
    }
  }

  async findPaginated(query: PaginatedQuery) {
    try {
      return await this.hotelRepository.findPaginated(query);
    } catch (error) {
      handleErrorCatch(error);
      return { data: [], pagination: { total: 0, size: query.size, page: query.page } };
    }
  }

  async findByCity(city: string): Promise<Hotel[]> {
    try {
      return await this.hotelRepository.findByCity(city);
    } catch (error) {
      handleErrorCatch(error);
      return [];
    }
  }

  async searchHotels(dto: HotelSearchDto) {
    try {
      return await this.amadeusService.searchHotels(dto);
    } catch (error) {
      this.logger.warn('⚠️ Amadeus failed. Falling back to Hotelbeds.');
      try {
        return await this.hotelbedsService.searchHotels(dto);
      } catch (fallbackError) {
        handleErrorCatch(fallbackError);
        return [];
      }
    }
  }

  async bookHotel(hotel: Partial<Hotel>): Promise<Hotel | null> {
    try {
      const entity = this.hotelRepository.create(hotel);
      return await this.hotelRepository.save(entity);
    } catch (error) {
      handleErrorCatch(error);
      return null;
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
      return { data: [], pagination: { total: 0, size: query.size, page: query.page } };
    }
  }

  async cancelBooking(id: string, userId: string): Promise<Hotel | null> {
    try {
      const booking = await this.hotelRepository.findById(id);
      if (!booking || booking.userId !== userId) {
        throw new Error('Booking not found or access denied');
      }
      booking.status = 'CANCELLED';
      return await this.hotelRepository.save(booking);
    } catch (error) {
      handleErrorCatch(error);
      return null;
    }
  }
}
