import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';import { BaseService } from 'src/libs/core/base/base.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { RentalEntity } from '../entity/rental.entity';
import { LocationEntity } from '../entity/location.entity';
import { CarRepository } from '../repository/car.repository';
import { LocationRepository } from '../repository/location.repository';
import {SearchLocationsDto} from '../dto/SearchLocations.dto';
import {SearchRidesDto} from '../dto/searchRides.dto';
import {SelectRideDto} from '../dto/selectRide.dto';
import {BookRideDto} from '../dto/bookRide.dto';
import {AvailableRide} from '../dto/availableRide.dto';
import {LocationSearchResult} from '../dto/location-search-result.dto';


import { RentalType } from 'src/libs/common/constants/constants';

@Injectable()
export class CarService implements BaseService<RentalEntity> {
  constructor(
    private readonly carRepository: CarRepository,
    private readonly locationRepository: LocationRepository,
  ) {}

  async create(entity: RentalEntity): Promise<RentalEntity> {
    try {
      return await this.carRepository.save(entity);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findAll(): Promise<RentalEntity[]> {
    try {
      return await this.carRepository.findAll();
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findById(id: string): Promise<RentalEntity> {
    try {
      const rental = await this.carRepository.findById(id);
      if (!rental) {
        throw new NotFoundException('Rental not found');
      }
      return rental;
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findByIdForUser(id: string, userId: string): Promise<RentalEntity> {
    try {
      const rental = await this.findById(id);
      if (rental.userId !== userId) {
        throw new NotFoundException('Rental not found');
      }
      return rental;
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async update(id: string, entity: Partial<RentalEntity>): Promise<RentalEntity> {
    try {
      return await this.carRepository.findOneAndUpdateById(id, entity);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.carRepository.deleteById(id);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async searchLocations(searchDto: SearchLocationsDto): Promise<BaseResponse<LocationSearchResult[]>> {
    try {
      // Mock location search for now
      const mockLocations: LocationSearchResult[] = [
        {
          id: '1',
          name: 'Ikeja',
          type: 'town',
          country: searchDto.country,
          address: 'Ikeja, Lagos State, Nigeria'
        },
        {
          id: '2',
          name: 'Obalende',
          type: 'town',
          country: searchDto.country,
          address: 'Obalende, Lagos Island, Lagos State, Nigeria'
        },
        {
          id: '3',
          name: 'Victoria Island',
          type: 'town',
          country: searchDto.country,
          address: 'Victoria Island, Lagos State, Nigeria'
        },
        {
          id: '4',
          name: 'Abuja Airport',
          type: 'town',
          country: searchDto.country,
          address: 'Nnamdi Azikiwe International Airport, Abuja, Nigeria'
        }
      ];

      // Filter based on search term if provided
      let results = mockLocations;
      if (searchDto.searchTerm) {
        results = mockLocations.filter(location => 
          location.name.toLowerCase().includes(searchDto.searchTerm.toLowerCase()) ||
          location.address.toLowerCase().includes(searchDto.searchTerm.toLowerCase())
        );
      }

      return BaseResponse.successResponse(results, 'Locations retrieved successfully');
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async searchRides(searchDto: SearchRidesDto): Promise<BaseResponse<AvailableRide[]>> {
    try {
      const mockAvailableRides: AvailableRide[] = [
        {
          id: '1',
          rideClass: 'Economy',
          carName: 'Toyota Corolla',
          totalSeats: 5,
          carType: 'Automatic',
          bagsAccommodation: 2,
          hasAirConditioning: true,
          price: 45.00
        },
        {
          id: '2',
          rideClass: 'Compact',
          carName: 'Honda Civic',
          totalSeats: 5,
          carType: 'Manual',
          bagsAccommodation: 3,
          hasAirConditioning: true,
          price: 55.00
        },
        {
          id: '3',
          rideClass: 'SUV',
          carName: 'Ford Explorer',
          totalSeats: 7,
          carType: 'Automatic',
          bagsAccommodation: 5,
          hasAirConditioning: true,
          price: 85.00
        }
      ];

      return BaseResponse.successResponse(mockAvailableRides, 'Available rides retrieved successfully');
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async selectRide(selectDto: SelectRideDto): Promise<BaseResponse<any>> {
    try {
      // Mock location validation for now 
      console.log(`Validating pickup: ${selectDto.pickupLocation}, dropoff: ${selectDto.dropoffLocation}`);

      // Generate a temporary ID for the selection
      const tempRentalId = `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      const result = {
        message: 'Ride selected successfully',
        redirectUrl: `/api/car/book/${tempRentalId}`,
        rentalId: tempRentalId,
        selectionData: {
          type: selectDto.type,
          pickupLocation: selectDto.pickupLocation,
          dropoffLocation: selectDto.dropoffLocation,
          pickupDate: selectDto.pickupDate,
          pickupTime: selectDto.pickupTime,
          dropoffDate: selectDto.dropoffDate,
          dropoffTime: selectDto.dropoffTime,
          includeDriver: selectDto.includeDriver,
          rideClass: selectDto.rideClass,
          carName: selectDto.carName,
          carType: selectDto.carType,
          totalSeats: selectDto.totalSeats,
          bagsAccommodation: selectDto.bagsAccommodation,
          hasAirConditioning: selectDto.hasAirConditioning,
          price: selectDto.price
        }
      };

      return BaseResponse.successResponse(result, 'Ride selected successfully');
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async bookRide(bookDto: BookRideDto, userId: string): Promise<BaseResponse<{ message: string; bookingId: string }>> {
    try {
      // Generate a booking reference similar to flight service
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      const bookingReference = Array.from({ length: 12 }, () =>
        chars.charAt(Math.floor(Math.random() * chars.length))
      ).join('');

      // Create a complete rental entity with all data 
      const rentalData: Partial<RentalEntity> = {
        bookingReference: bookingReference,
        userId ,
        email: bookDto.email,
        firstName: bookDto.firstName,
        lastName: bookDto.lastName,
        title: bookDto.title,
        phoneNumber: bookDto.phoneNumber,
        dateOfBirth: new Date(bookDto.dateOfBirth),
        status: 'BOOKED'
      };
      console.log('About to save rental data:', rentalData);
      
      const bookedRental = await this.carRepository.save(rentalData as RentalEntity);
      
      console.log('Successfully saved rental:', bookedRental);

      const result = {
        message: 'Ride booked successfully',
        bookingId: bookedRental.id,
        bookingReference: bookingReference
      };

      return BaseResponse.successResponse(result, 'Ride booked successfully');
    } catch (err) {
      handleErrorCatch(err);
    }
  }


  async findAllBookings(
    query: PaginatedQuery,
    userId: string
 ): Promise<{ data: RentalEntity[]; pagination: { total: number; page: number; size: number } }> {
    try {
      console.log('findAllBookings called with userId:', userId);
      console.log('UserId type:', typeof userId);
      console.log('Query:', JSON.stringify(query, null, 2));

      // Always filter by userId for user-specific requests
      const result = await this.carRepository.findPaginatedByUser(userId, query);
      
      console.log('Query result:', JSON.stringify(result, null, 2));
      
      return result;
    } catch (err) {
      handleErrorCatch(err);
    }
  }


  async findByBookingReference(reference: string, userId: string): Promise<RentalEntity> {
    try {
      const rental = await this.carRepository.findByBookingReference(reference);
      
      if (!rental || rental.userId !== userId) {
        throw new NotFoundException('Booking not found');
      }
      return rental;
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  private async getLocationByName(locationName: string): Promise<LocationEntity> {
    const location = await this.locationRepository.findByName(locationName);

    if (!location) {
      throw new NotFoundException(`Location ${locationName} not found`);
    }

    return location;
  }

  private determineLocationType(locationName: string): 'town' | 'street' | 'hotel' {
    if (locationName.toLowerCase().includes('hotel') || locationName.toLowerCase().includes('resort')) {
      return 'hotel';
    } else if (locationName.toLowerCase().includes('street') || locationName.toLowerCase().includes('avenue')) {
      return 'street';
    } else {
      return 'town';
    }
  }
}