import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BaseService } from 'src/libs/core/base/base.service';
import { User } from 'src/modules/auth/entity/user.entity';
import { CarSearchDto } from '../dto/car-offer-search.dto';
import { Car } from '../entity/car.entity';
import { CarRepository } from '../repository/car.repository';

@Injectable()
export class CarService implements BaseService<Car> {
  private readonly logger = new Logger(CarService.name);

  @Inject()
  private readonly carRepository: CarRepository;

  constructor(
    @Inject('PRIMARY_CLIENT') private readonly primaryClient: AxiosInstance,
  ) {}

  async create(entity: Car): Promise<Car> {
    this.logger.log('[create] Creating new car entity');
    this.logger.debug(`[create] Payload: ${JSON.stringify(entity)}`);
    try {
      const car = this.carRepository.create(entity);
      const saved = await this.carRepository.save(car);
      this.logger.log(`[create] Car saved with ID: ${saved.id}`);
      return saved;
    } catch (error) {
      this.logger.error('[create] Error occurred', error);
      handleErrorCatch(error);
    }
  }

  async findAll(): Promise<Car[]> {
    this.logger.log('[findAll] Fetching all cars');
    try {
      const cars = await this.carRepository.findAll();
      this.logger.log(`[findAll] Total cars fetched: ${cars.length}`);
      return cars;
    } catch (error) {
      this.logger.error('[findAll] Error occurred', error);
      handleErrorCatch(error);
    }
  }

  async update(id: string, entity: Partial<Car>): Promise<Car> {
    this.logger.log(`[update] Updating car with ID: ${id}`);
    this.logger.debug(`[update] Update payload: ${JSON.stringify(entity)}`);
    try {
      await this.carRepository.findOneAndUpdate({ id }, entity);
      const updated = await this.findById(id);
      this.logger.log(`[update] Update successful for ID: ${id}`);
      return updated;
    } catch (error) {
      this.logger.error(`[update] Error updating car ID: ${id}`, error);
      handleErrorCatch(error);
    }
  }

  async delete(id: string): Promise<void> {
    this.logger.log(`[delete] Deleting car with ID: ${id}`);
    try {
      await this.carRepository.delete({ id });
      this.logger.log(`[delete] Deletion successful for ID: ${id}`);
    } catch (error) {
      this.logger.error(`[delete] Error deleting car ID: ${id}`, error);
      handleErrorCatch(error);
    }
  }

  async findById(id: string): Promise<Car | null> {
    this.logger.log(`[findById] Looking up car with ID: ${id}`);
    try {
      const result = await this.carRepository.findOne({ where: { id } });
      this.logger.debug(`[findById] Found: ${JSON.stringify(result)}`);
      return result;
    } catch (error) {
      this.logger.error(`[findById] Error finding car ID: ${id}`, error);
      handleErrorCatch(error);
      return null;
    }
  }

  async searchCars(payload: CarSearchDto, user: User): Promise<any> {
    this.logger.log(`[searchCars] Searching cars for user: ${user.id}`);
    this.logger.debug(`[searchCars] Payload: ${JSON.stringify(payload)}`);
    try {
      const [pickupDate, pickupTime] = payload.pickupDateTime.split('T');
      const [dropoffDate, dropoffTime] = payload.dropoffDateTime.split('T');

      const params = {
        pickUpLocationCode: payload.pickupLocation,
        dropOffLocationCode: payload.dropoffLocation,
        pickUpDate: pickupDate,
        pickUpTime: pickupTime,
        dropOffDate: dropoffDate,
        dropOffTime: dropoffTime,
      };

      this.logger.debug(
        `[searchCars] Amadeus Params: ${JSON.stringify(params)}`,
      );

      const token = await this.getAccessToken();
      this.logger.debug(`[searchCars] Using Token: ${token}`);

      const response = await this.primaryClient.get(
        '/v1/shopping/availability/rental-car',
        {
          params,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const results = response.data.data;
      const provider = 'Amadeus';

      if (!results || results.length === 0) {
        this.logger.warn('[searchCars] No cars found for given criteria');
        throw new Error('No cars available for the selected duration');
      }

      const selected = results[0];
      const pickup = new Date(payload.pickupDateTime);
      const dropoff = new Date(payload.dropoffDateTime);
      const durationInHours = Math.ceil((+dropoff - +pickup) / 36e5);

      const rental = this.carRepository.create({
        userId: user.id,
        model: selected.vehicleInfo?.acrissCode || 'Unknown Model',
        brand: selected.vehicleInfo?.brand || 'Generic Brand',
        category: selected.vehicleInfo?.category || 'Standard',
        pickupLocation: payload.pickupLocation,
        dropoffLocation: payload.dropoffLocation,
        pickupDateTime: pickup,
        dropoffDateTime: dropoff,
        includeDriver: payload.includeDriver,
        provider,
        status: 'booked',
        bookingReference: 'CAR-' + Date.now(),
      });

      const saved = await this.carRepository.save(rental);
      this.logger.log(
        `[searchCars] Booking completed. Ref: ${saved.bookingReference}`,
      );

      return {
        rental: saved,
        durationInHours,
      };
    } catch (error) {
      this.logger.error('[searchCars] Primary car search failed', error);
      handleErrorCatch(error);
    }
  }

  async getUserBookingHistory(userId: string): Promise<any[]> {
    this.logger.log(
      `[getUserBookingHistory] Fetching history for user: ${userId}`,
    );
    try {
      const bookings = await this.carRepository.findAll({
        where: { userId },
        order: { createdAt: 'DESC' },
      });

      const result = bookings.map((b) => {
        const duration = Math.ceil(
          (+new Date(b.dropoffDateTime) - +new Date(b.pickupDateTime)) / 36e5,
        );
        return {
          bookingReference: b.bookingReference,
          status: b.status,
          provider: b.provider,
          pickupDateTime: b.pickupDateTime,
          dropoffDateTime: b.dropoffDateTime,
          durationInHours: duration,
          cancelledAt: b.cancelledAt,
        };
      });

      this.logger.debug(
        `[getUserBookingHistory] Found ${result.length} bookings`,
      );
      return result;
    } catch (error) {
      this.logger.error(
        `[getUserBookingHistory] Failed to fetch history for user: ${userId}`,
        error,
      );
      handleErrorCatch(error);
    }
  }

  async cancelCar(id: string, userId: string): Promise<any> {
    this.logger.log(
      `[cancelCar] Cancelling car with ID: ${id} for user: ${userId}`,
    );
    try {
      const booking = await this.carRepository.findOne({
        where: { id, userId },
      });

      if (!booking) {
        this.logger.warn('[cancelCar] Booking not found or access denied');
        throw new Error('Booking not found or access denied');
      }

      if (booking.status === 'cancelled') {
        this.logger.warn('[cancelCar] Booking already cancelled');
        throw new Error('Booking is already cancelled');
      }

      await this.carRepository.findOneAndUpdate(
        { id },
        {
          status: 'cancelled',
          cancelledAt: new Date(),
        },
      );

      this.logger.log(
        `[cancelCar] Booking cancelled successfully for ID: ${id}`,
      );
      return { message: 'Booking cancelled successfully' };
    } catch (error) {
      this.logger.error(
        `[cancelCar] Car cancellation failed for ID: ${id}`,
        error,
      );
      handleErrorCatch(error);
    }
  }

  async lookupLocation(keyword: string): Promise<any[]> {
    this.logger.log(`[lookupLocation] Looking up keyword: ${keyword}`);
    try {
      const response = await this.primaryClient.get(
        '/v1/reference-data/locations',
        {
          params: {
            keyword,
            subType: 'AIRPORT,CITY',
            'page[limit]': 5,
          },
        },
      );

      this.logger.log(
        `[lookupLocation] Results returned: ${response.data.data.length}`,
      );

      return response.data.data.map((loc) => ({
        name: loc.name,
        iataCode: loc.iataCode,
        subType: loc.subType,
        detailedName: loc.address?.cityName || loc.name,
      }));
    } catch (error) {
      this.logger.error('[lookupLocation] Lookup failed', error);
      handleErrorCatch(error);
    }
  }

  private async getAccessToken(): Promise<string> {
    this.logger.log('[getAccessToken] Requesting Amadeus access token');
    try {
      const { data } = await this.primaryClient.post(
        'https://test.api.amadeus.com/v1/security/oauth2/token',
        new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: process.env.AMADEUS_CLIENT_ID,
          client_secret: process.env.AMADEUS_CLIENT_SECRET,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        },
      );
      this.logger.log('[getAccessToken] Token acquired successfully');
      return data.access_token;
    } catch (error) {
      this.logger.error('[getAccessToken] Failed to get token', error);
      handleErrorCatch(error);
    }
  }
}
