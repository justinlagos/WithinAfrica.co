import { Module } from '@nestjs/common';
import { FlightController } from './controller/flight.controller';
import { FlightBookingRepository } from './repository/flight-booking.repository';
import { FlightSearchRepository } from './repository/flight-search.repository';
import { HttpModule } from '@nestjs/axios';
import { AirportService } from './serice/airport.service';
import { FlightService } from './serice/flight.service';
import { UserService } from '../auth/services/user.service';


@Module({
  imports: [HttpModule  ],
  controllers: [
    FlightController,
       
  ],
  providers: [
    FlightService,
    AirportService,
    FlightBookingRepository,
    FlightSearchRepository,
    UserService,
    
  ],
  exports: [],
})
export class FlightModule {}
