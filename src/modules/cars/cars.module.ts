import { Module } from '@nestjs/common';
import { CarController } from './controller/car.controller';
import { CarService } from './service/car.service';
import { CarRepository } from './repository/car.repository';
import axios from 'axios';
import { UserRepository } from '../auth/repository/user.repository';
import { LocationRepository } from './repository/location.repository';

@Module({
  imports: [],
  controllers: [CarController],
  providers: [
    CarService,
    CarRepository,
    LocationRepository,
    UserRepository,
    {
      provide: 'PRIMARY_CLIENT',
      useValue: axios.create({
        baseURL: 'https://test.api.amadeus.com',
        headers: { 'Content-Type': 'application/json' },
      }),
    },
    {
      provide: 'FALLBACK_CLIENT',
      useValue: axios.create({
        baseURL: 'https://fallback.api.example.com',
        headers: { 'Content-Type': 'application/json' },
      }),
    },
  ],
})
export class CarModule {}
