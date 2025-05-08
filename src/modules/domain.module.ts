import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';
import { AuthModule } from './auth/auth.module';
import { CarModule } from './cars/cars.module';
import { HotelModule } from './hotel/hotel.module';

import { VisaModule } from './visa/visa.module';
import { ToolkitModule } from './toolkit/toolkit.module';
@Module({
  imports: [
    AuthModule,
    CarModule,
    VisaModule,
    HotelModule,
    ToolkitModule,
    SharedModule,
  ],
})
export class DomainModule {}
