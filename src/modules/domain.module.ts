import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CarModule } from './cars/cars.module';
import { VisaModule } from './visa/visa.module';
import { FlightModule } from './flight/flight.module';
import { HotelModule } from './hotel/hotel.module';
import { ToolkitModule } from './toolkits/toolkit.module';
import { SharedModule } from 'src/shared/shared.module';

@Module({
  imports: [
    AuthModule,
    CarModule,
    VisaModule,
    HotelModule,
    ToolkitModule,
    SharedModule,
    FlightModule,
  ],
})
export class DomainModule {}
