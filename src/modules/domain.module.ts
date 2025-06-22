import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';
import { AuthModule } from './auth/auth.module';
import { BlogModule } from './blog/blog.module';
import { CarModule } from './cars/cars.module';
import { CommunityTipModule } from './community-tip/community-tip.module';
import { SavedCountryModule } from './countries/country.module';
import { FlightModule } from './flight/flight.module';
import { HotelModule } from './hotel/hotel.module';
import { LocalTipsModule } from './local-tips/localtips.module';
import { NotificationModule } from './notifications/notifications.module';
import { OpenAiModule } from './openai/openai.module';
import { PaymentModule } from './payment/payment.module';
import { ToolkitModule } from './toolkits/toolkit.module';
import { VisaModule } from './visa/visa.module';

@Module({
  imports: [
    PaymentModule,
    AuthModule,
    CarModule,
    VisaModule,
    HotelModule,
    ToolkitModule,
    SharedModule,
    FlightModule,
    LocalTipsModule,
    OpenAiModule,
    NotificationModule,
    SavedCountryModule,
    CommunityTipModule,
    BlogModule,
  ],
})
export class DomainModule {}
