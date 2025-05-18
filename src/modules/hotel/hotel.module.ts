import { Module } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { UserRepository } from '../auth/repository/user.repository';
import { HotelsController } from './controller/hotels.controller';
import { HotelRepository } from './repository/hotels.repository';
import { AmadeusService } from './service/amadeus.service';
import { TrawexHotelsService } from './service/trawex-hotels.service';
import { HotelsService } from './service/hotels.service';
import { encode } from 'punycode';
const qs = require('qs');
@Module({
  imports: [],
  controllers: [HotelsController],
  providers: [
    HotelsService,
    AmadeusService,
    TrawexHotelsService,
    HotelRepository,
    UserRepository,
    {
      provide: 'AMADEUS_CLIENT',
      useFactory: () =>
        axios.create({
          baseURL: Config.AMADEUS_BASE_URL,
          headers: {
            Accept: 'application/json',
          },
        }),
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () =>
        axios.create({
          baseURL: 'https://travelnext.works/api',
          headers: {
            'Content-Type': 'application/json',
          },
        }),
    },
  ],
  exports: [
    HotelsService,
    AmadeusService,
    TrawexHotelsService,
    HotelRepository,
    UserRepository,
    {
      provide: 'AMADEUS_CLIENT',
      useFactory: () =>
        axios.create({
          baseURL: Config.AMADEUS_BASE_URL,
          headers: {
            Accept: 'application/json',
          },
        }),
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () =>
        axios.create({
          baseURL: 'https://travelnext.works/api',
          headers: {
            'Content-Type': 'application/json',
          },
        }),
    },
  ],
})
export class HotelModule {}
