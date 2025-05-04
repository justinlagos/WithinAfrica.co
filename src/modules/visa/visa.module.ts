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
          baseURL: Config.VISA_PRIMARY_API_URL,
          headers: {
            'x-api-key': Config.VISA_PRIMARY_API_KEY,
          },
        });
      },
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.VISA_FALLBACK_API_URL,
          headers: {
            'x-api-key': Config.VISA_FALLBACK_API_KEY,
          },
        });
      },
    },
  ],
})
export class VisaModule {}
