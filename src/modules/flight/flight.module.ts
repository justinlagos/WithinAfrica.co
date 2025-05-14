import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FlightController } from './controller/flight.controller';
import { FlightService } from './serice/flight.service';
import { AirportService } from './serice/airport.service';
import { Flights } from './entity/flight.entity';
import { FlightBookingRepository } from './repository/flight-booking.repository';
import { FlightSearchRepository } from './repository/flight-search.repository';
import { HttpModule } from '@nestjs/axios';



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
    
  ],
  exports: [],
})
export class FlightModule {}
