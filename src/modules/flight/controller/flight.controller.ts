import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { Airport } from '../dto/airtport.dto';
import { FlightBookingDto } from '../dto/tr_flight-booking.dto';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { AirportService } from '../serice/airport.service';
import { FlightService } from '../serice/flight.service';

@Controller({
  path: 'flight',
  version: '1',
})
export class FlightController {
  constructor(
    private readonly flightService: FlightService,
    private readonly airportService: AirportService,
  ) {}

  @Get('airports')
  @HttpCode(200)
  async searchAirports(
    @Query('search') search: string,
  ): Promise<BaseResponse<Airport[]>> {
    if (!search || !search.trim()) {
      throw new BadRequestException('Query parameter `search` is required');
    }
    const result = this.airportService.search(search);
    return BaseResponse.successResponse<Airport[]>(
      result,
      'Airports retrieved successfully.',
    );
  }

  @Post('search')
  async searchFlights(@Body() dto: GetFlightDto) {
    const search = await this.flightService.getFlight(dto);
    return BaseResponse.successResponse<FlightSearch>(
      search,
      'Flight search complete.',
    );
  }

  //Book flight
  @Post('booking')
  async saveBooking(@Body() dto: FlightBookingDto) {
    const booking = await this.flightService.saveBooking(dto);
    return BaseResponse.successResponse<FlightBooking>(
      booking,
      'Booking successful.',
    );
  }
  //Get Booking by Id
  @Get('booking/:id')
  async getBookingById(@Param('id') id: string) {
    const booking = await this.flightService.findById(id);
    return BaseResponse.successResponse<FlightBooking>(
      booking,
      'Booking retrieved successfully.',
    );
  }

  // All Bookings
  @Get('bookings')
  async getAllBookings(
    @Query() query: PaginatedQuery,
  ): Promise<PaginatedResponse<FlightBooking[]>> {
    const { data, pagination } =
      await this.flightService.findAllBookings(query);
    return PaginatedResponse.successResponse<FlightBooking[]>(
      data,
      pagination,
      'Bookings retrieved successfully.',
    );
  }

  //Get booking by reference Id
  @Get('reference/:ref')
  async getByReference(@Param('ref') ref: string) {
    const booking = await this.flightService.findByBookingReference(ref);
    return BaseResponse.successResponse<FlightBooking>(
      booking,
      'Booking retrieved by reference.',
    );
  }
  // @Post('booking/email')
  // sendToEmail(@Body() dto: SendToEmailDto) {
  //   return this.flightService.sendBookingToEmail(dto.bookingReference, dto.email);
  // }
}
