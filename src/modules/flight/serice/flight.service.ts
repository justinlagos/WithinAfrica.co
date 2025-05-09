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
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FlightService implements BaseService<FlightBooking> {
  constructor(
    private readonly searchRepo: FlightSearchRepository,
    private readonly bookingRepo: FlightBookingRepository,
    private readonly airportService: AirportService,
  ) {}

  async create(entity: FlightBooking): Promise<FlightBooking> {
    return this.bookingRepo.create(entity);
  }

  async findAll(): Promise<FlightBooking[]> {
    return this.bookingRepo.findAll();
  }

  async findById(id: string): Promise<FlightBooking> {
    return this.bookingRepo.findById(id);
  }

  async update(id: string, entity: Partial<FlightBooking>): Promise<FlightBooking> {
    return this.bookingRepo.findOneAndUpdate({ id }, entity);
  }

  async delete(id: string): Promise<void> {
    await this.bookingRepo.delete({ id });
  }

  // GET "/flight/search" Save and return search parameters
 async getFlight(dto: GetFlightDto): Promise<BaseResponse<FlightSearch>> {
    try {
      // Validate airports exist
      const fromMatches = this.airportService.search(dto.from);
      const toMatches = this.airportService.search(dto.to);
      if (!fromMatches.length || !toMatches.length) {
        throw new BadRequestException('Invalid origin or destination airport');
      }

      // Build entity data
      const toSave = {
        from: dto.from,
        to: dto.to,
        departureDate: dto.departureDate,
        returnDate: dto.returnDate,
        passengers: dto.adults ?? 1,
        travelClass: dto.cabin ?? 'economy',
      } as Partial<FlightSearch>;

      // Save to DB
      const saved = await this.searchRepo.save(toSave);

      return BaseResponse.successResponse(saved, 'Search saved');
    } catch (err) {
      return BaseResponse.errorResponse(err.message);
    }
  }


  // POST "/flight/booking" Save booking details
  async saveBooking(dto: FlightBookingDto): Promise<BaseResponse<FlightBooking>> {
    try {

      // Generate reference
      const bookingReference = `BOOK-${uuidv4()}`;
      const passenger = dto.passengerDetails[0];

      // Build booking entity
      const toSave = {
        bookingReference,
        flightId: dto.flightId,
        fullName: passenger.fullName,
        email: passenger.email,
        phone: passenger.phone,
        flightDetails: dto.passengerDetails,
      } as Partial<FlightBooking>;

      // Persist to DB
      const saved = await this.bookingRepo.save(toSave);
      return BaseResponse.successResponse(saved, 'Booking successful');
    } catch (err) {
      return BaseResponse.errorResponse(err.message);
    }
  }

  // GET all bookings "/flight/bookings" Paginated bookings
  async findAllBookings(
    query: PaginatedQuery,
  ): Promise<BaseResponse<{ data: FlightBooking[]; pagination: { total: number; page: number; size: number } }>> {
    try {
      const pageData = await this.bookingRepo.findPaginated(query);
      return BaseResponse.successResponse(pageData, 'Bookings fetched');
    } catch (err) {
      return BaseResponse.errorResponse(err.message);
    }
  } catch (err) {
      return BaseResponse.errorResponse(err.message);
    }
  

  // GET "/flight/booking/:id"
  async findByIdResponse(id: string): Promise<BaseResponse<FlightBooking>> {
    try {
      const booking = await this.bookingRepo.findById(id);
      if (!booking) throw new NotFoundException('Booking not found');
      return BaseResponse.successResponse(booking);
    } catch (err) {
      return BaseResponse.errorResponse(err.message);
    }
  }

  //GET booking by ref "/flight/reference/:ref"
  async findByBookingReference(
    reference: string,
  ): Promise<BaseResponse<FlightBooking>> {
    try {
      const booking = await this.bookingRepo.findByBookingReference(reference);
      if (!booking) throw new NotFoundException('Reference not found');
      return BaseResponse.successResponse(booking);
    } catch (err) {
      return BaseResponse.errorResponse(err.message);
    }
  }
}
