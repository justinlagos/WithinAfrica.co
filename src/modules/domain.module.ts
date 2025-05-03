import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CarModule } from './cars/cars.module';

@Module({
  imports: [AuthModule, CarModule],
})
export class DomainModule {}
