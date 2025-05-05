import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CarModule } from './cars/cars.module';
import { VisaModule } from './visa/visa.module';
import { HotelModule } from './hotel/hotel.module';

@Module({
  imports: [AuthModule, CarModule, VisaModule, HotelModule],
})
export class DomainModule {}
