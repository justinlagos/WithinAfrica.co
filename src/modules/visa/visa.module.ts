import { Module } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { VisaController } from './controller/visa.controller';
import { VisaRepository } from './repository/visa.repository';
import { VisaService } from './service/visa.service';
import { UserRepository } from '../auth/repository/user.repository';
@Module({
  imports: [],
  controllers: [VisaController],
  providers: [
    VisaRepository,
    VisaService,
    UserRepository,
    {
      provide: 'PRIMARY_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.SHERPA_BASE_URL,
          headers: {
            'x-api-key': Config.SHERPA_API_KEY,
          },
        });
      },
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.FLUXIR_BASE_URL,
          headers: {
            'x-api-key': Config.FLUXIR_BASE_URL_KEY,
          },
        });
      },
    },
  ],
})
export class VisaModule {}
