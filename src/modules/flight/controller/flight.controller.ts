import { Controller,Body, Get, Query, BadRequestException ,Param,HttpCode,HttpStatus,Version,Post,Req,Res,  UseGuards, NotFoundException,} from '@nestjs/common';
import { FlightService }  from '../serice/flight.service';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { AirportService } from '../serice/airport.service';
import { Airport }        from '../dto/airtport.dto';
import { AuthGuard } from 'src/libs/common/guards/auth.guard'
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { User } from 'src/modules/auth/entity/user.entity';
import { SelectFlightDto } from '../dto/selectFlight.dto';
import { ApiBody } from '@nestjs/swagger';
import { FlightBookingDto } from '../dto/flight-booking.dto';
import { PassengerDto } from '../dto/passenger.dto';
import { TravelAddOnsDto } from '../dto/travel-addOns.dto';
import { SeatSelectionDto } from '../dto/seat-selection.dto';
import { ExtraOptionsDto } from '../dto/extra-options.dto';
import { SeatMapRequestDto } from '../dto/seatMap.dto';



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
): Promise<BaseResponse<any>> {
  const { data, pagination } = await this.flightService.getFlight(dto);
  return BaseResponse.successResponse(
    { data, pagination },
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
    const data = await this.flightService.saveBooking(dto, user.id);
  return BaseResponse.successResponse(
    data,
    'Booking Saved Succesfully'
  );  }



  // Get Booking by Id
@Get('booking/:id')
@UseGuards(AuthGuard)
async getBookingById(
  @Param('id') id: string,
  @CurrentUser() user: User,
): Promise<BaseResponse<{
  flightDetails: FlightOfferDto;
  passengerDetails: PassengerDto[];
  travelAddOns: TravelAddOnsDto;
  seatSelection: SeatSelectionDto;
  extraOptions: ExtraOptionsDto;
}>> {
  const data = await this.flightService.getBookingWithDetails(id, user.id);
  return BaseResponse.successResponse(
    data,
    'Booking details retrieved successfully.'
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


 @Post('select')
@HttpCode(HttpStatus.OK)
async selectFlight(
  @Body() payload: SelectFlightDto,
): Promise<BaseResponse<any>> {
  const result = await this.flightService.selectFlight(payload);
  return BaseResponse.successResponse(
    result,
    'Flight selection recorded successfully',
  );
}


 @Get('raw/:sessionId/:offerId')
   @UseGuards(AuthGuard)
  async getRawOffer(
    @Param('sessionId') sessionId: string,
    @Param('offerId') offerId: string,
  ) {
     const result = await this.flightService.getRawOfferBySessionAndId(sessionId, offerId );
return BaseResponse.successResponse(
    result,
    'raw offer retrieved successfully',
  );   }


 @Get('mapper/:sessionId/:offerId')
   @UseGuards(AuthGuard)
  async getSeatMappp(
    @Param('sessionId') sessionId: string,
    @Param('offerId') offerId: string,
  ) {
      const result = await this.flightService.getSeatMap(sessionId, offerId);
return BaseResponse.successResponse(
    result,
    'Flight seat map retrieved successfully',
  );  }

}
 