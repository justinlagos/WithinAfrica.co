import { Module } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { HotelsController } from './controller/hotels.controller';
import { HotelsService } from './service/hotels.service';
import { AmadeusService } from './service/amadeus.service';
import { HotelbedsService } from './service/hotelbeds.service';
import { HotelRepository } from './repository/hotels.repository';
import { UserRepository } from '../auth/repository/user.repository';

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
      useFactory: () => {
        return axios.create({
          baseURL: Config.AMADEUS_BASE_URL,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        });
      },
    },

    {
      provide: 'HOTELBEDS_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.HOTELBEDS_BASE_URL,
          headers: {
            Accept: 'application/json',
            Authorization:
              'Basic ' +
              Buffer.from(`${Config.HOTELBEDS_API_KEY}:${Config.HOTELBEDS_SHARED_SECRET}`).toString('base64'),
          },
        });
      },
    },
  ],
})
export class HotelModule {}
