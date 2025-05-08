import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CarModule } from './cars/cars.module';
import { VisaModule } from './visa/visa.module';
import{FlightModule}from './flight/flight.module'
@Module({
  imports: [AuthModule, CarModule, VisaModule,FlightModule],
})
export class DomainModule {}
