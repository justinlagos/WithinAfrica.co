import { Module } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { VisaController } from './controller/visa.controller';
import { VisaRepository } from './repository/visa.repository';
import { VisaService } from './service/visa.service';
import { UserRepository } from '../auth/repository/user.repository';
import { SherpaApiService } from './service/sherpa.service';
import { RapidApiService } from './service/Ivisa.service';
@Module({
  imports: [],
  controllers: [VisaController],
  providers: [
    VisaRepository,
    VisaService,
    SherpaApiService,
    RapidApiService,
    UserRepository,
    {
      provide: 'PRIMARY_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: 'https://requirements-api.joinsherpa.com',
          headers: {
            'Content-Type': 'application/vnd.api+json',
            'X-Api-Key': 'AIzaSyCd3jDrVQKwFnj_hk3j1gIjkqCghP3c3TY',
          },
        });
      },
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: 'https://visa-requirement.p.rapidapi.com',
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key':
              '705fcc920emsh7cddd093bdc0b8bp17d53bjsnaa7deb2d409a',
            'X-RapidAPI-Host': 'visa-requirement.p.rapidapi.com',
          },
        });
      },
    },
  ],
})
export class VisaModule {}
