import { Controller,Body, Get, Query, BadRequestException ,Param,HttpCode,HttpStatus,Version,Post,Req,Res,} from '@nestjs/common';
import { FlightService }  from '../serice/flight.service';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { Request, Response } from 'express';
import { FlightBookingDto } from '../dto/tr_flight-booking.dto';
import { AirportService } from '../serice/airport.service';
import { Airport }        from '../dto/airtport.dto';
import { FlightBooking } from '../entity/tr_flight-booking.entity';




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
      throw new BadRequestException('Query parameter `search` is required');
    }
    return this.airportService.search(search);
  }
//Search Flight
 @Post('search')
  searchFlights(
    @Body() query: GetFlightDto,
    @Req() req: Request,
  ) {
    const userId = req['user']?.id || 'anonymous';
    return this.flightService.getFlight({ ...query });
  }

  //Book Flight
  @Post('booking')
  saveBooking(@Body() body: FlightBookingDto) {
    return this.flightService.saveBooking(body);
  }

  //Get flight booking by id
  @Get('booking/:id')
  getBookingById(@Param('id') id: string) {
    return this.flightService.findByIdResponse(id);
  }

  //Get all bookings
  @Get('bookings')
  getAllBookings(
    @Query('page') page = '1',
    @Query('size') size = '10',
  ) {
    return this.flightService.findAllBookings( {
      page: Number(page),
      size: Number(size),
    });
  }

  //Get booking by booking reference
  @Get('reference/:ref')
  getByReference(@Param('ref') ref: string) {
    return this.flightService.findByBookingReference(ref);
  }

  // @Post('booking/email')
  // sendToEmail(@Body() dto: SendToEmailDto) {
  //   return this.flightService.sendBookingToEmail(dto.bookingReference, dto.email);
  // }
}
