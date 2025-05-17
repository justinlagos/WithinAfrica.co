import { Injectable, Logger } from '@nestjs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { Hotel } from '../entity/hotel.entity';
import { HotelRepository } from '../repository/hotels.repository';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { AmadeusService } from './amadeus.service';
import { TrawexHotelsService } from './trawex-hotels.service';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { HotelBookingWrapperDto } from '../dto/hotel-booking.dto';
import { User } from 'src/modules/auth/entity/user.entity';
import { BookingStatus } from 'src/libs/common';

@Injectable()
export class HotelsService implements BaseService<Hotel> {
  private readonly logger = new Logger(HotelsService.name);

  constructor(
    private readonly hotelRepository: HotelRepository,
    private readonly amadeusService: AmadeusService,
    private readonly trawexService: TrawexHotelsService,
  ) {}

  async create(entity: Hotel): Promise<Hotel> {
    this.logger.log('Creating new hotel booking');
    try {
      const hotel = this.hotelRepository.create(entity);
      const saved = await this.hotelRepository.save(hotel);
      this.logger.log('Hotel booking saved successfully');
      return saved;
    } catch (error) {
      this.logger.error('Error creating hotel booking', error);
      handleErrorCatch(error);
    }
  }

  async findAll(): Promise<Hotel[]> {
    this.logger.log('Fetching all hotel records');
    try {
      return await this.hotelRepository.findAll();
    } catch (error) {
      this.logger.error('Error fetching all hotels', error);
      handleErrorCatch(error);
    }
  }

  async update(id: string, entity: Partial<Hotel>): Promise<Hotel> {
    this.logger.log(`Updating hotel record with ID: ${id}`);
    try {
      await this.hotelRepository.findOneAndUpdateById(id, entity);
      return await this.findById(id);
    } catch (error) {
      this.logger.error(`Error updating hotel with ID: ${id}`, error);
      handleErrorCatch(error);
    }
  }

  async delete(id: string): Promise<void> {
    this.logger.log(`Deleting hotel with ID: ${id}`);
    try {
      await this.hotelRepository.deleteById(id);
    } catch (error) {
      this.logger.error(`Error deleting hotel with ID: ${id}`, error);
      handleErrorCatch(error);
    }
  }

  async findById(id: string): Promise<Hotel> {
    this.logger.log(`Fetching hotel by ID: ${id}`);
    try {
      const hotel = await this.hotelRepository.findById(id);
      if (!hotel) throw new Error('Hotel not found');
      return hotel;
    } catch (error) {
      this.logger.error(`Error finding hotel with ID: ${id}`, error);
      handleErrorCatch(error);
    }
  }

  async findPaginated(query: PaginatedQuery) {
    this.logger.log('Fetching paginated hotel data');
    try {
      return await this.hotelRepository.findPaginated(query);
    } catch (error) {
      this.logger.error('Error fetching paginated hotels', error);
      handleErrorCatch(error);
    }
  }

  async findByCity(city: string): Promise<Hotel[]> {
    this.logger.log(`Fetching hotels by city: ${city}`);
    try {
      return await this.hotelRepository.findByCity(city);
    } catch (error) {
      this.logger.error(`Error fetching hotels for city: ${city}`, error);
      handleErrorCatch(error);
    }
  }

  async searchHotels(dto: HotelSearchDto): Promise<{ hotels: HotelSearchResult[]; total: number; message?: string }> {
    this.logger.log(`Starting hotel search for destination: ${dto.destination}`);
    try {
      if (dto.destination.length !== 3 || dto.destination !== dto.destination.toUpperCase()) {
        this.logger.debug(`Resolving city: ${dto.destination}`);
        const cities = await this.autocompleteCity(dto.destination);

        if (!cities.length) {
          throw new Error(`Invalid city name: ${dto.destination}`);
        }

        dto.destination = cities[0].iataCode;
        dto.city_name = cities[0].name;
        dto.country_name = cities[0].country || 'United Arab Emirates';
      }

      const [amadeusResult, trawexResult] = await Promise.allSettled([
        this.amadeusService.searchHotels(dto),
        this.trawexService.searchHotels(dto),
      ]);

      const hotelsA = amadeusResult.status === 'fulfilled' ? amadeusResult.value.hotels : [];
      const hotelsB = trawexResult.status === 'fulfilled' ? trawexResult.value.hotels : [];

      const hotels = [...hotelsA, ...hotelsB];
      const total = hotels.length;
      const message = [
        amadeusResult.status === 'fulfilled' ? 'Amadeus OK' : 'Amadeus failed',
        trawexResult.status === 'fulfilled' ? 'Trawex OK' : 'Trawex failed',
      ].join(' | ');

      this.logger.log(`Hotel search completed. Total results: ${total}`);
      return { hotels, total, message };
    } catch (error) {
      this.logger.error('Hotel search failed', error);
      handleErrorCatch(error);
    }
  }

  async persistBookHotel(hotel: Partial<Hotel>): Promise<Hotel> {
    this.logger.log(`Booking hotel: ${hotel.name}`);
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

      const saved = await this.hotelRepository.save(entity);
      this.logger.log('Hotel booking saved successfully');
      return saved;
    } catch (error) {
      this.logger.error('Error booking hotel', error);
      handleErrorCatch(error);
    }
  }

  async getBookingsByUser(userId: string, query: PaginatedQuery) {
    this.logger.log(`Fetching bookings for user: ${userId}`);
    try {
      return await this.hotelRepository.findPaginated({
        ...query,
        filterBy: 'userId',
        filter: userId,
      });
    } catch (error) {
      this.logger.error('Error fetching user bookings', error);
      handleErrorCatch(error);
    }
  }

  async cancelBooking(id: string, userId: string): Promise<Hotel> {
    this.logger.log(`Cancelling booking ID: ${id} for user: ${userId}`);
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
      const saved = await this.hotelRepository.save(booking);
      this.logger.log('Booking cancelled successfully');
      return saved;
    } catch (error) {
      this.logger.error('Error cancelling booking', error);
      handleErrorCatch(error);
    }
  }

  async autocompleteCity(keyword: string) {
    this.logger.debug(`Autocomplete search for keyword: ${keyword}`);
    try {
      const rawCities = await this.amadeusService.getCitiesByKeyword(keyword);
      return rawCities.map((city) => ({
        name: city.name,
        iataCode: city.iataCode,
        country: city.address?.countryCode || '',
      }));
    } catch (error) {
      this.logger.error('Error in autocompleteCity', error);
      handleErrorCatch(error);
    }
  }

  async getCitySuggestions(keyword: string) {
    this.logger.debug(`Fetching city suggestions for keyword: ${keyword}`);
    try {
      const cities = await this.amadeusService.getCitiesByKeyword(keyword);
      return cities.map((city) => ({
        name: city.name,
        iataCode: city.iataCode,
        country: city.address?.countryCode || '',
      }));
    } catch (error) {
      this.logger.error('Error in getCitySuggestions', error);
      handleErrorCatch(error);
    }
  }
  async getHotelDetailsById(
    hotelId: string,
    query: { 
      checkInDate: string; 
      checkOutDate: string; 
      guests: {
        adults: number;
        children?: number;
        childAges?: number[];
      }[];
      roomQuantity?: number;
      currency?: string;
     },
  ) {
    this.logger.log(`Fetching hotel details by ID: ${hotelId}`);
    
    try {
      const checkInDate = query.checkInDate || new Date().toISOString().split('T')[0];
      const checkOutDate = query.checkOutDate || new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const guests = query.guests?.length ? query.guests : [{ adults: 1}];
      const roomQuantity = query.roomQuantity || 1;
    
      const [detailsResponse, ratingsResponse, offersResponse] = await Promise.all([
        this.amadeusService.getHotelById(hotelId),
        this.amadeusService.getHotelRating(hotelId),
        this.amadeusService.getHotelOffersById(hotelId, {
          checkInDate,
          checkOutDate,
          guests,
          roomQuantity,
          currency: query.currency,
        }),
      ]);
  
      const hotel = detailsResponse?.[0];
      const rating = ratingsResponse?.[0];
  
      if (!hotel) throw new Error('Hotel not found');
  
      return {
        hotelId: hotel.hotelId,
        name: hotel.name,
        address: hotel.address,
        geoCode: hotel.geoCode,
        description: hotel.description?.text || '',
        rating: rating?.overallRating || 0,
        sentiments: rating?.sentiments || {},
        amenities: hotel.amenities || [],
        images: hotel.images || [],
        rooms: offersResponse || [],
      };
    } catch (error) {
      this.logger.error('Error fetching hotel details', error);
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
    this.logger.debug(`Fetching rooms for hotel ID: ${hotelId}`);
    try {
<<<<<<< HEAD
      const guests = [
        {
          adults: query.adults || 1,
          children: query.children || 0,
        },
      ];
  
      const rooms = await this.amadeusService.getHotelOffersById(hotelId, {
        checkInDate: query.checkInDate,
        checkOutDate: query.checkOutDate,
        guests,
      });


=======
      const rooms = await this.amadeusService.getHotelOffersById(
        hotelId,
        query,
      );
>>>>>>> dev-alebs
      return rooms;
    } catch (error) {
      this.logger.error('Error fetching hotel rooms', error);
      throw error;
    }
  }

  async bookHotelOffer(offerId: string, dto: HotelBookingWrapperDto, user: User) {
    this.logger.log(`Booking hotel offer ID: ${offerId} for user: ${user.id}`);
    try {
      const { amadeusConfirmation, localBooking } = await this.amadeusService.bookHotel(
        offerId,
        dto.data,
        user,
      );

      const saved = await this.hotelRepository.save(
        this.hotelRepository.create(localBooking),
      );

      return {
        message: 'Hotel booked and saved locally',
        confirmation: amadeusConfirmation,
        local: saved,
      };
    } catch (error) {
      this.logger.error('Error booking hotel offer', error);
      handleErrorCatch(error);
    }
  }

  async getRawHotelsByCity(cityCode: string) {
    this.logger.debug(`Fetching raw hotel list for city code: ${cityCode}`);
    try {
      const hotels = await this.amadeusService.getHotelsByCityCode(cityCode);
      return hotels.map((hotel) => ({
        hotelId: hotel.hotelId,
        name: hotel.name,
        latitude: hotel.geoCode?.latitude,
        longitude: hotel.geoCode?.longitude,
      }));
    } catch (error) {
      this.logger.error('Error fetching raw hotels by city', error);
      handleErrorCatch(error);
    }
  }
}
