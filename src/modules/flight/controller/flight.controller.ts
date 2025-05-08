import { Controller,Body, Get, Query, BadRequestException ,Param,HttpCode,HttpStatus,Version,Post,Req,Res,} from '@nestjs/common';
import { FlightService }  from '../serice/flight.service';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { Request, Response } from 'express';
import { FlightBookingDto } from '../dto/tr_flight-booking.dto';
import { AirportService } from '../serice/airport.service';
import { Airport }        from '../dto/airtport.dto';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { FlightSelection } from '../entity/tr_flight-selection.entity';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { FlightSelectDto } from '../dto/tr_flight-select.dto';
import { SearchFlightDto } from '../dto/searchFlight.dto';



@Controller({
  path: 'flight',
  version: '1',
})
export class FlightController {
  constructor(
    private readonly flightService: FlightService,
    private readonly airportService: AirportService,
  ) {}

  // All Airports
  @Get('airports')
  async searchAirports(@Query('search') search: string): Promise<Airport[]> {
    if (!search || !search.trim()) {
      throw new BadRequestException('Query parameter `search` is required');
    }
    return this.airportService.search(search);
  }

  // search flight
  @Get('search')
async searchFlights(@Query() query: GetFlightDto, @Req() req: Request, @Res() res: Response) {
  try {
    const userId = req['user']?.id || 'anonymous';
    const result = await this.flightService.getFlight({ ...query, userId });
    return res.status(HttpStatus.OK).json({ success: true, data: result });
  } catch (err) {
    return res.status(HttpStatus.BAD_REQUEST).json({ success: false, message: err.message });
  }
}


   // Save Booking
   @Post('book')
   async saveBooking(@Body() body: FlightBookingDto, @Res() res: Response) {
     try {
       const saved = await this.flightService.saveBooking(body);
       return res.status(HttpStatus.CREATED).json({ success: true, data: saved });
     } catch (err) {
       return res.status(HttpStatus.BAD_REQUEST).json({ success: false, message: err.message });
     }
   }
 
   // Get Booking by ID
   @Get('booking/:id')
   async getBookingById(@Param('id') id: string, @Res() res: Response) {
     try {
       const booking = await this.flightService.findBookingById(id);
       if (!booking) {
         return res.status(HttpStatus.NOT_FOUND).json({ success: false, message: 'Booking not found' });
       }
       return res.status(HttpStatus.OK).json({ success: true, data: booking });
     } catch (err) {
       return res.status(HttpStatus.BAD_REQUEST).json({ success: false, message: err.message });
     }
   }
 
   // Get All Bookings (Paginated)
   @Get('bookings')
   async getAllBookings(@Query() query: any, @Req() req: Request, @Res() res: Response) {
     try {
       const userId = req['user']?.id || 'anonymous';
       const result = await this.flightService.findAllBookings(userId, query);
       return res.status(HttpStatus.OK).json({ success: true, data: result });
     } catch (err) {
       return res.status(HttpStatus.BAD_REQUEST).json({ success: false, message: err.message });
     }
   }
 
   // Find by Booking Reference
   @Get('reference/:ref')
   async getByReference(@Param('ref') ref: string, @Res() res: Response) {
     try {
       const result = await this.flightService.findByBookingReference(ref);
       if (!result) {
         return res.status(HttpStatus.NOT_FOUND).json({ success: false, message: 'Reference not found' });
       }
       return res.status(HttpStatus.OK).json({ success: true, data: result });
     } catch (err) {
       return res.status(HttpStatus.BAD_REQUEST).json({ success: false, message: err.message });
     }
    }
}
