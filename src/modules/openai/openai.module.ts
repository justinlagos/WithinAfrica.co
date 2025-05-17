// src/modules/openai/openai.module.ts
import { Module } from '@nestjs/common';
import { OpenAiService } from './service/openai.service';
import { OpenAiController } from './controller/openai.controller';
import { LocalTipsService } from '../local-tips/service/local-tips.service';
import axios from 'axios';
import { Config } from 'src/config';
import { LocalTipsRepository } from '../local-tips/repository/local-tips.repository';

@Module({
  imports: [],
  controllers: [OpenAiController],
  providers: [
    OpenAiService,
    LocalTipsService,
    LocalTipsRepository,
    {
      provide: 'OPEN_AI_PRIMARY_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENAI_BASE_URL,
          headers: {
            Authorization: `Bearer ${Config.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        });
      },
    },
    {
      provide: 'OPEN_AI_BACKUP_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENAI_BASE_URL, // You can switch to another backup baseURL if needed
          headers: {
            Authorization: `Bearer ${Config.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        });
      },
    },
  ],
  exports: [OpenAiService, 'OPEN_AI_PRIMARY_CLIENT', 'OPEN_AI_BACKUP_CLIENT'],
})
export class OpenAiModule {}
