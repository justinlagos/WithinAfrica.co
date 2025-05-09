import { Module } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { UserRepository } from '../auth/repository/user.repository';
import { HotelsController } from './controller/hotels.controller';
import { HotelRepository } from './repository/hotels.repository';
import { AmadeusService } from './service/amadeus.service';
import { HotelbedsService } from './service/hotelbeds.service';
import { HotelsService } from './service/hotels.service';


@Module({
  imports: [],
  controllers: [HotelsController],
  providers: [
    HotelsService,
    AmadeusService,
    HotelbedsService,
    HotelRepository,
    UserRepository,

    {
      provide: 'AMADEUS_CLIENT',
      useFactory: () =>
        axios.create({
          baseURL: Config.AMADEUS_BASE_URL,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }),
    },

    {
      provide: 'HOTELBEDS_CLIENT',
      useFactory: () =>
        axios.create({
          baseURL: Config.HOTELBEDS_BASE_URL,
          headers: {
            Accept: 'application/json',
            Authorization:
              'Basic ' +
              Buffer.from(
                `${Config.HOTELBEDS_API_KEY}:${Config.HOTELBEDS_SHARED_SECRET}`,
              ).toString('base64'),
          },
        }),
    },
  ],
})
export class HotelModule {}
