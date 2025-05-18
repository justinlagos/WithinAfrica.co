import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { FlightController } from './controller/flight.controller';
import { FlightBookingRepository } from './repository/flight-booking.repository';
import { FlightSearchRepository } from './repository/flight-search.repository';
import { AirportService } from './serice/airport.service';
import { FlightService } from './serice/flight.service';

@Module({
  imports: [HttpModule],
  controllers: [FlightController],
  providers: [
    FlightService,
    AirportService,
    FlightBookingRepository,
    FlightSearchRepository,
  ],
  exports: [
    FlightService,
    FlightBookingRepository,
    FlightSearchRepository,
    AirportService,
    HttpModule,
  ],
})
export class FlightModule {}
