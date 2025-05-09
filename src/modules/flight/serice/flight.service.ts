import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { BaseService } from 'src/libs/core/base/base.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightSearchRepository } from '../repository/flight-search.repository';
import { FlightBookingRepository } from '../repository/flight-booking.repository';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightBookingDto, PassengerDto } from '../dto/tr_flight-booking.dto';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { AirportService } from '../serice/airport.service';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FlightService implements BaseService<FlightBooking> {
  constructor(
    private readonly searchRepo: FlightSearchRepository,
    private readonly bookingRepo: FlightBookingRepository,
    private readonly airportService: AirportService,
  ) {}

 async create(entity: FlightBooking): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.save(entity);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findAll(): Promise<FlightBooking[]> {
    try {
      return await this.bookingRepo.findAll();
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findById(id: string): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.findById(id);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async update(id: string, entity: Partial<FlightBooking>): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.findOneAndUpdate({ id }, entity);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.bookingRepo.delete({ id });
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async getFlight(dto: GetFlightDto): Promise<FlightSearch> {
    try {
      const fromMatches = this.airportService.search(dto.from);
      const toMatches = this.airportService.search(dto.to);
      if (!fromMatches.length || !toMatches.length) {
        throw new BadRequestException('Invalid origin or destination airport');
      }
      const toSave = {
        from: dto.from,
        to: dto.to,
        departureDate: dto.departureDate,
        returnDate: dto.returnDate,
        passengers: dto.adults ?? 1,
        travelClass: dto.cabin ?? 'economy',
      } as Partial<FlightSearch>;
      return await this.searchRepo.save(toSave);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async saveBooking(dto: FlightBookingDto): Promise<FlightBooking> {
    try {
      const bookingReference = `BOOK-${uuidv4()}`;
      const passenger = dto.passengerDetails[0];
      const toSave = {
        bookingReference,
        flightId: dto.flightId,
        fullName: passenger.fullName,
        email: passenger.email,
        phone: passenger.phone,
        flightDetails: dto.passengerDetails,
      } as Partial<FlightBooking>;
      return await this.bookingRepo.save(toSave);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

 async findAllBookings(
  query: PaginatedQuery,
): Promise<{ data: FlightBooking[]; pagination: { total: number; page: number; size: number } }> {
  try {
    return await this.bookingRepo.findPaginated(query);
  } catch (err) {
    handleErrorCatch(err);
  }
}

  async findByBookingReference(reference: string): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.findByBookingReference(reference);
    } catch (err) {
      handleErrorCatch(err);
    }
  }
}
