import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CarModule } from './cars/cars.module';
import { VisaModule } from './visa/visa.module';

@Module({
  imports: [AuthModule, CarModule, VisaModule],
})
export class DomainModule {}
