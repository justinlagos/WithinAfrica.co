import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CarModule } from './cars/cars.module';
import { LocalTipsModule } from './local-tips/localtips.module';
import { VisaModule } from './visa/visa.module';
import { FlightModule } from './flight/flight.module';
import { HotelModule } from './hotel/hotel.module';
import { ToolkitModule } from './toolkits/toolkit.module';
import { SharedModule } from 'src/shared/shared.module';
import { OpenAiModule } from './openai/openai.module';

@Module({
  imports: [
    AuthModule,
    CarModule,
    VisaModule,
    HotelModule,
    ToolkitModule,
    SharedModule,
    FlightModule,
    LocalTipsModule,
    OpenAiModule,
  ],
})
export class DomainModule {}
