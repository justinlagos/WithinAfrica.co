import { Controller,Body, Get, Query, BadRequestException ,Param,HttpCode,HttpStatus,Version,Post,Req,Res,  UseGuards,} from '@nestjs/common';
import { FlightService }  from '../serice/flight.service';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { Request, Response } from 'express';
import { FlightBookingDto } from '../dto/tr_flight-booking.dto';
import { AirportService } from '../serice/airport.service';
import { Airport }        from '../dto/airtport.dto';
import { AuthGuard } from 'src/libs/common/guards/auth.guard'
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { FlightViewDto } from '../dto/flightView.dto';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { User } from 'src/modules/auth/entity/user.entity';
import { SelectFlightDto } from '../dto/selectFlight.dto';
import { ApiBody, ApiParam } from '@nestjs/swagger';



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
  
  // Book flight
   @Post('book')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async bookFlight(
    @Body() dto: FlightBookingDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<any>> {
    return this.flightService.saveBooking(dto, user.id);
  }

  // View Booking Details
  @Post('view-booking-details')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async viewBookingDetails(
    @Body() dto: FlightViewDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<any>> {
    return this.flightService.viewBookingDetails(dto);
  }

  // Get Booking by Id
  @Get('booking/:id')
  @UseGuards(AuthGuard)
  async getBookingById(
    @Param('id') id: string,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<FlightBooking>> {
    const booking = await this.flightService.findByIdForUser(id, user.id);
    return BaseResponse.successResponse(
      booking,
      'Booking retrieved successfully.',
    );
  }

  // All Bookings for authenticated user
  @Get('bookings')
  @UseGuards(AuthGuard)
  async getAllBookings(
    @Query() query: PaginatedQuery,
    @CurrentUser() user: User,
  ): Promise<PaginatedResponse<FlightBooking[]>> {
    const { data, pagination } = await this.flightService.findAllBookings(
      query,
      user.id,
    );
    return PaginatedResponse.successResponse<FlightBooking[]>(
      data,
      pagination,
      'Bookings retrieved successfully.',
    );
  }

  // Get booking by reference Id
  @Get('booking-reference/:ref')
  @UseGuards(AuthGuard)
  async getByReference(
    @Param('ref') ref: string,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<FlightBooking>> {
    const booking = await this.flightService.findByBookingReference(ref, user.id);
    return BaseResponse.successResponse(
      booking,
      'Booking retrieved by reference.',
    );
  }


  @ApiBody({ type: SelectFlightDto })
  @Post('select')
  @HttpCode(HttpStatus.OK)
  async selectFlight(
  @Body('search') search: GetFlightDto,
  @Body('selectedOffer') selectedOffer: FlightOfferDto,
    
  ): Promise<BaseResponse<{ }>> {
  console.log('search:', search);
  console.log('selectedOffer:', selectedOffer);

  const result = await this.flightService.selectFlight({ search, selectedOffer });
  return BaseResponse.successResponse(
    result,
    'Flight selection recorded successfully',
  );
}

}
 