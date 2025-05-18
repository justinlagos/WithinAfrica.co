import {
  Controller,
  Body,
  Get,
  Query,
  BadRequestException,
  Param,
  HttpCode,
  HttpStatus,
  Version,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { FlightService } from '../serice/flight.service';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { Request, Response } from 'express';
import { FlightBookingDto } from '../dto/tr_flight-booking.dto';
import { AirportService } from '../serice/airport.service';
import { Airport } from '../dto/airtport.dto';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { FlightViewDto } from '../dto/flightView.dto';

@Controller({
  path: 'flight',
  version: '1',
})
export class FlightController {
  constructor(
    private readonly flightService: FlightService,
    private readonly airportService: AirportService,
  ) {}

  // Search Airport
  @Get('airports')
  async searchAirports(@Query('search') search: string): Promise<Airport[]> {
    if (!search || !search.trim()) {
      throw new BadRequestException('Query parameter search is required');
    }
    return this.airportService.search(search);
  }

  //Search flight
  @Post('search')
  @HttpCode(HttpStatus.OK)
  async searchFlights(
    @Body() dto: GetFlightDto,
  ): Promise<BaseResponse<FlightOfferDto[]>> {
    const offers = await this.flightService.getFlight(dto);
    return BaseResponse.successResponse(
      offers,
      'Flight offers retrieved successfully',
    );
  }

  //Book flight
  @Post('book')
  async bookFlight(@Body() dto: FlightBookingDto) {
    const result = await this.flightService.saveBooking(dto);
    return BaseResponse.successResponse(result, 'Flight booked successfully.');
  }

  // View Booking Details
  @Post('view-booking-details')
  @HttpCode(HttpStatus.OK)
  async viewBookingDetails(
    @Body() dto: FlightViewDto,
  ): Promise<BaseResponse<any>> {
    return this.flightService.viewBookingDetails(dto);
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
  @Get('booking-refId/:ref')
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
