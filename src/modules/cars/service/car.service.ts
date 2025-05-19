// import { Inject, Injectable, Logger } from '@nestjs/common';
// import { AxiosInstance } from 'axios';
// import { handleErrorCatch } from 'src/libs/common/helpers/util';
// import { BaseService } from 'src/libs/core/base/base.service';
// import { User } from 'src/modules/auth/entity/user.entity';
// import { CarSearchDto } from '../dto/car-offer-search.dto';
// import { Car } from '../entity/car.entity';
// import { CarRepository } from '../repository/car.repository';

// @Injectable()
// export class CarService implements BaseService<Car> {
//   private readonly logger = new Logger(CarService.name);

//   @Inject()
//   private readonly carRepository: CarRepository;

//   constructor(
//     @Inject('PRIMARY_CLIENT') private readonly primaryClient: AxiosInstance,
//   ) {}

//   async create(entity: Car): Promise<Car> {
//     this.logger.log('[create] Creating new car entity');
//     this.logger.debug(`[create] Payload: ${JSON.stringify(entity)}`);
//     try {
//       const car = this.carRepository.create(entity);
//       const saved = await this.carRepository.save(car);
//       this.logger.log(`[create] Car saved with ID: ${saved.id}`);
//       return saved;
//     } catch (error) {
//       this.logger.error('[create] Error occurred', error);
//       handleErrorCatch(error);
//     }
//   }

//   async findAll(): Promise<Car[]> {
//     this.logger.log('[findAll] Fetching all cars');
//     try {
//       const cars = await this.carRepository.findAll();
//       this.logger.log(`[findAll] Total cars fetched: ${cars.length}`);
//       return cars;
//     } catch (error) {
//       this.logger.error('[findAll] Error occurred', error);
//       handleErrorCatch(error);
//     }
//   }

//   async update(id: string, entity: Partial<Car>): Promise<Car> {
//     this.logger.log(`[update] Updating car with ID: ${id}`);
//     this.logger.debug(`[update] Update payload: ${JSON.stringify(entity)}`);
//     try {
//       await this.carRepository.findOneAndUpdate({ id }, entity);
//       const updated = await this.findById(id);
//       this.logger.log(`[update] Update successful for ID: ${id}`);
//       return updated;
//     } catch (error) {
//       this.logger.error(`[update] Error updating car ID: ${id}`, error);
//       handleErrorCatch(error);
//     }
//   }

//   async delete(id: string): Promise<void> {
//     this.logger.log(`[delete] Deleting car with ID: ${id}`);
//     try {
//       await this.carRepository.delete({ id });
//       this.logger.log(`[delete] Deletion successful for ID: ${id}`);
//     } catch (error) {
//       this.logger.error(`[delete] Error deleting car ID: ${id}`, error);
//       handleErrorCatch(error);
//     }
//   }

//   async findById(id: string): Promise<Car | null> {
//     this.logger.log(`[findById] Looking up car with ID: ${id}`);
//     try {
//       const result = await this.carRepository.findOne({ where: { id } });
//       this.logger.debug(`[findById] Found: ${JSON.stringify(result)}`);
//       return result;
//     } catch (error) {
//       this.logger.error(`[findById] Error finding car ID: ${id}`, error);
//       handleErrorCatch(error);
//       return null;
//     }
//   }

//   async searchCars(payload: CarSearchDto, user: User): Promise<any> {
//     this.logger.log(`[searchCars] Searching cars for user: ${user.id}`);
//     this.logger.debug(`[searchCars] Payload: ${JSON.stringify(payload)}`);
//     try {
//       const [pickupDate, pickupTime] = payload.pickupDateTime.split('T');
//       const [dropoffDate, dropoffTime] = payload.dropoffDateTime.split('T');

//       const params = {
//         pickUpLocationCode: payload.pickupLocation,
//         dropOffLocationCode: payload.dropoffLocation,
//         pickUpDate: pickupDate,
//         pickUpTime: pickupTime,
//         dropOffDate: dropoffDate,
//         dropOffTime: dropoffTime,
//       };

//       this.logger.debug(
//         `[searchCars] Amadeus Params: ${JSON.stringify(params)}`,
//       );

//       const token = await this.getAccessToken();
//       this.logger.debug(`[searchCars] Using Token: ${token}`);

//       const response = await this.primaryClient.get(
//         '/v1/shopping/availability/rental-car',
//         {
//           params,
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       const results = response.data.data;
//       const provider = 'Amadeus';

//       if (!results || results.length === 0) {
//         this.logger.warn('[searchCars] No cars found for given criteria');
//         throw new Error('No cars available for the selected duration');
//       }

//       const selected = results[0];
//       const pickup = new Date(payload.pickupDateTime);
//       const dropoff = new Date(payload.dropoffDateTime);
//       const durationInHours = Math.ceil((+dropoff - +pickup) / 36e5);

//       const rental = this.carRepository.create({
//         userId: user.id,
//         model: selected.vehicleInfo?.acrissCode || 'Unknown Model',
//         brand: selected.vehicleInfo?.brand || 'Generic Brand',
//         category: selected.vehicleInfo?.category || 'Standard',
//         pickupLocation: payload.pickupLocation,
//         dropoffLocation: payload.dropoffLocation,
//         pickupDateTime: pickup,
//         dropoffDateTime: dropoff,
//         includeDriver: payload.includeDriver,
//         provider,
//         status: 'booked',
//         bookingReference: 'CAR-' + Date.now(),
//       });

//       const saved = await this.carRepository.save(rental);
//       this.logger.log(
//         `[searchCars] Booking completed. Ref: ${saved.bookingReference}`,
//       );

//       return {
//         rental: saved,
//         durationInHours,
//       };
//     } catch (error) {
//       this.logger.error('[searchCars] Primary car search failed', error);
//       handleErrorCatch(error);
//     }
//   }

//   async getUserBookingHistory(userId: string): Promise<any[]> {
//     this.logger.log(
//       `[getUserBookingHistory] Fetching history for user: ${userId}`,
//     );
//     try {
//       const bookings = await this.carRepository.findAll({
//         where: { userId },
//         order: { createdAt: 'DESC' },
//       });

//       const result = bookings.map((b) => {
//         const duration = Math.ceil(
//           (+new Date(b.dropoffDateTime) - +new Date(b.pickupDateTime)) / 36e5,
//         );
//         return {
//           bookingReference: b.bookingReference,
//           status: b.status,
//           provider: b.provider,
//           pickupDateTime: b.pickupDateTime,
//           dropoffDateTime: b.dropoffDateTime,
//           durationInHours: duration,
//           cancelledAt: b.cancelledAt,
//         };
//       });

//       this.logger.debug(
//         `[getUserBookingHistory] Found ${result.length} bookings`,
//       );
//       return result;
//     } catch (error) {
//       this.logger.error(
//         `[getUserBookingHistory] Failed to fetch history for user: ${userId}`,
//         error,
//       );
//       handleErrorCatch(error);
//     }
//   }

//   async cancelCar(id: string, userId: string): Promise<any> {
//     this.logger.log(
//       `[cancelCar] Cancelling car with ID: ${id} for user: ${userId}`,
//     );
//     try {
//       const booking = await this.carRepository.findOne({
//         where: { id, userId },
//       });

//       if (!booking) {
//         this.logger.warn('[cancelCar] Booking not found or access denied');
//         throw new Error('Booking not found or access denied');
//       }

//       if (booking.status === 'cancelled') {
//         this.logger.warn('[cancelCar] Booking already cancelled');
//         throw new Error('Booking is already cancelled');
//       }

//       await this.carRepository.findOneAndUpdate(
//         { id },
//         {
//           status: 'cancelled',
//           cancelledAt: new Date(),
//         },
//       );

//       this.logger.log(
//         `[cancelCar] Booking cancelled successfully for ID: ${id}`,
//       );
//       return { message: 'Booking cancelled successfully' };
//     } catch (error) {
//       this.logger.error(
//         `[cancelCar] Car cancellation failed for ID: ${id}`,
//         error,
//       );
//       handleErrorCatch(error);
//     }
//   }

//   async lookupLocation(keyword: string): Promise<any[]> {
//     this.logger.log(`[lookupLocation] Looking up keyword: ${keyword}`);
//     try {
//       const response = await this.primaryClient.get(
//         '/v1/reference-data/locations',
//         {
//           params: {
//             keyword,
//             subType: 'AIRPORT,CITY',
//             'page[limit]': 5,
//           },
//         },
//       );

//       this.logger.log(
//         `[lookupLocation] Results returned: ${response.data.data.length}`,
//       );

//       return response.data.data.map((loc) => ({
//         name: loc.name,
//         iataCode: loc.iataCode,
//         subType: loc.subType,
//         detailedName: loc.address?.cityName || loc.name,
//       }));
//     } catch (error) {
//       this.logger.error('[lookupLocation] Lookup failed', error);
//       handleErrorCatch(error);
//     }
//   }

//   private async getAccessToken(): Promise<string> {
//     this.logger.log('[getAccessToken] Requesting Amadeus access token');
//     try {
//       const { data } = await this.primaryClient.post(
//         'https://test.api.amadeus.com/v1/security/oauth2/token',
//         new URLSearchParams({
//           grant_type: 'client_credentials',
//           client_id: process.env.AMADEUS_CLIENT_ID,
//           client_secret: process.env.AMADEUS_CLIENT_SECRET,
//         }),
//         {
//           headers: {
//             'Content-Type': 'application/x-www-form-urlencoded',
//           },
//         },
//       );
//       this.logger.log('[getAccessToken] Token acquired successfully');
//       return data.access_token;
//     } catch (error) {
//       this.logger.error('[getAccessToken] Failed to get token', error);
//       handleErrorCatch(error);
//     }
//   }
// }




// import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
// import { BaseService } from 'src/libs/core/base/base.service';
// import { BaseResponse } from 'src/libs/core/base/base.response';
// import { PaginatedQuery } from 'src/libs/types/global-types';
// import { handleErrorCatch } from 'src/libs/common/helpers/util';
// import { RentalEntity } from '../entity/rental.entity';
// import { LocationEntity } from '../entity/location.entity';
// import { CarRepository } from '../repository/car.repository';
// import { LocationRepository } from '../repository/location.repository';
// import {
//   SearchLocationsDto,
//   SearchRidesDto,
//   SelectRideDto,
//   BookRideDto,
//   AvailableRide,
//   LocationSearchResult
// } from '../dto/car.dto';
// import { RentalType } from 'src/libs/common/constants/constants'; // Use the common enum

// @Injectable()
// export class CarService implements BaseService<RentalEntity> {
//   constructor(
//     private readonly carRepository: CarRepository,
//     private readonly locationRepository: LocationRepository,
//   ) {}

//   async create(entity: RentalEntity): Promise<RentalEntity> {
//     try {
//       return await this.carRepository.save(entity);
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async findAll(): Promise<RentalEntity[]> {
//     try {
//       return await this.carRepository.findAll();
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async findById(id: string): Promise<RentalEntity> {
//     try {
//       const rental = await this.carRepository.findById(id);
//       if (!rental) {
//         throw new NotFoundException('Rental not found');
//       }
//       return rental;
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   // async findByIdForUser(id: string, userId: string): Promise<RentalEntity> {
//   //   const rental = await this.findById(id);
//   //   if (rental.userId !== userId) {
//   //     throw new NotFoundException('Rental not found');
//   //   }
//   //   return rental;
//   // }

//   async update(id: string, entity: Partial<RentalEntity>): Promise<RentalEntity> {
//     try {
//       return await this.carRepository.findOneAndUpdateById(id, entity);
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async delete(id: string): Promise<void> {
//     try {
//       await this.carRepository.deleteById(id);
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async searchLocations(searchDto: SearchLocationsDto): Promise<BaseResponse<LocationSearchResult[]>> {
//     try {
//       // Mock location search for now
//       const mockLocations: LocationSearchResult[] = [
//         {
//           id: '1',
//           name: 'Ikeja',
//           type: 'town',
//           country: searchDto.country,
//           address: 'Ikeja, Lagos State, Nigeria'
//         },
//         {
//           id: '2',
//           name: 'Obalende',
//           type: 'town',
//           country: searchDto.country,
//           address: 'Obalende, Lagos Island, Lagos State, Nigeria'
//         },
//         {
//           id: '3',
//           name: 'Victoria Island',
//           type: 'town',
//           country: searchDto.country,
//           address: 'Victoria Island, Lagos State, Nigeria'
//         },
//         {
//           id: '4',
//           name: 'Abuja Airport',
//           type: 'town',
//           country: searchDto.country,
//           address: 'Nnamdi Azikiwe International Airport, Abuja, Nigeria'
//         }
//       ];

//       // Filter based on search term if provided
//       let results = mockLocations;
//       if (searchDto.searchTerm) {
//         results = mockLocations.filter(location => 
//           location.name.toLowerCase().includes(searchDto.searchTerm.toLowerCase()) ||
//           location.address.toLowerCase().includes(searchDto.searchTerm.toLowerCase())
//         );
//       }

//       return BaseResponse.successResponse(results, 'Locations retrieved successfully');
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async searchRides(searchDto: SearchRidesDto): Promise<BaseResponse<AvailableRide[]>> {
//     try {
//       // This is a mock implementation. In reality, you'd query your car inventory
//       // based on availability, location, and dates
//       const mockAvailableRides: AvailableRide[] = [
//         {
//           id: '1',
//           rideClass: 'Economy',
//           carName: 'Toyota Corolla',
//           totalSeats: 5,
//           carType: 'Automatic',
//           bagsAccommodation: 2,
//           hasAirConditioning: true,
//           price: 45.00
//         },
//         {
//           id: '2',
//           rideClass: 'Compact',
//           carName: 'Honda Civic',
//           totalSeats: 5,
//           carType: 'Manual',
//           bagsAccommodation: 3,
//           hasAirConditioning: true,
//           price: 55.00
//         },
//         {
//           id: '3',
//           rideClass: 'SUV',
//           carName: 'Ford Explorer',
//           totalSeats: 7,
//           carType: 'Automatic',
//           bagsAccommodation: 5,
//           hasAirConditioning: true,
//           price: 85.00
//         }
//       ];

//       // Filter based on rental type and other criteria
//       return BaseResponse.successResponse(mockAvailableRides, 'Available rides retrieved successfully');
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async selectRide(selectDto: SelectRideDto): Promise<BaseResponse<any>> {
//     try {
//       // Mock location validation for now (skip actual DB lookup)
//       console.log(`Validating pickup: ${selectDto.pickupLocation}, dropoff: ${selectDto.dropoffLocation}`);

//       // Generate a temporary ID for the selection
//       const tempRentalId = `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

//       // Return ALL the selection data for frontend to use later
//       const result = {
//         message: 'Ride selected successfully',
//         redirectUrl: `/api/car/book/${tempRentalId}`,
//         rentalId: tempRentalId,
//         // Include all the selection data that frontend will need for booking
//         selectionData: {
//           type: selectDto.type,
//           pickupLocation: selectDto.pickupLocation,
//           dropoffLocation: selectDto.dropoffLocation,
//           pickupDate: selectDto.pickupDate,
//           pickupTime: selectDto.pickupTime,
//           dropoffDate: selectDto.dropoffDate,
//           dropoffTime: selectDto.dropoffTime,
//           includeDriver: selectDto.includeDriver,
//           rideClass: selectDto.rideClass,
//           carName: selectDto.carName,
//           carType: selectDto.carType,
//           totalSeats: selectDto.totalSeats,
//           bagsAccommodation: selectDto.bagsAccommodation,
//           hasAirConditioning: selectDto.hasAirConditioning,
//           price: selectDto.price
//         }
//       };

//       return BaseResponse.successResponse(result, 'Ride selected successfully');
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async bookRide( bookDto: BookRideDto): Promise<BaseResponse<{ message: string; bookingId: string }>> {
//     try {

//       // Create a complete rental entity with all data (selection + user details)
//       const rentalData: Partial<RentalEntity> = {
//         // Selection data
        
//         // User data
//         // userId: bookDto.userId,
//         // type : bookDto.type,
//         email: bookDto.email,
//         firstName: bookDto.firstName,
//         lastName: bookDto.lastName,
//         title: bookDto.title,
//         phoneNumber: bookDto.phoneNumber,
//         dateOfBirth: new Date(bookDto.dateOfBirth),
//         status: 'BOOKED'
//       };

//       const bookedRental = await this.carRepository.save(rentalData as RentalEntity);

//       const result = {
//         message: 'Ride booked successfully',
//         bookingId: bookedRental.id
//       };

//       return BaseResponse.successResponse(result, 'Ride booked successfully');
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   async findAllBookings(
//     query: PaginatedQuery,
//     userId?: string
//   ): Promise<{ data: RentalEntity[]; pagination: { total: number; page: number; size: number } }> {
//     try {
//       if (userId) {
//         return await this.carRepository.findPaginatedByUser(userId, query);
//       } else {
//         return await this.carRepository.findPaginatedBookings(query);
//       }
//     } catch (err) {
//       handleErrorCatch(err);
//     }
//   }

//   // async findByBookingReference(reference: string, userId: string): Promise<RentalEntity> {
//   //   try {
//   //     const rental = await this.carRepository.findByBookingReference(reference);
      
//   //     if (!rental || rental.userId !== userId) {
//   //       throw new NotFoundException('Booking not found');
//   //     }
//   //     return rental;
//   //   } catch (err) {
//   //     handleErrorCatch(err);
//   //   }
//   // }

//   private async getLocationByName(locationName: string): Promise<LocationEntity> {
//     const location = await this.locationRepository.findByName(locationName);

//     if (!location) {
//       throw new NotFoundException(`Location ${locationName} not found`);
//     }

//     return location;
//   }

//   private determineLocationType(locationName: string): 'town' | 'street' | 'hotel' {
//     // Basic logic to determine location type
//     if (locationName.toLowerCase().includes('hotel') || locationName.toLowerCase().includes('resort')) {
//       return 'hotel';
//     } else if (locationName.toLowerCase().includes('street') || locationName.toLowerCase().includes('avenue')) {
//       return 'street';
//     } else {
//       return 'town';
//     }
//   }
// }

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { BaseService } from 'src/libs/core/base/base.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { RentalEntity } from '../entity/rental.entity';
import { LocationEntity } from '../entity/location.entity';
import { CarRepository } from '../repository/car.repository';
import { LocationRepository } from '../repository/location.repository';
import {
  SearchLocationsDto,
  SearchRidesDto,
  SelectRideDto,
  BookRideDto,
  AvailableRide,
  LocationSearchResult
} from '../dto/car.dto';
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