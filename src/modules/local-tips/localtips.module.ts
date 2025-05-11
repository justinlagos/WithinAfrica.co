// src/modules/local-tips/localtips.module.ts
import { Module } from '@nestjs/common';
import { LocalTipsController } from './controller/local-tips.controller';
import { LocalTipsService } from './service/local-tips.service';
import { LocalTipsRepository } from './repository/local-tips.repository';
import { CommunityTipRepository } from './repository/community-tip.repository';
import { OpenAiService } from '../openai/service/openai.service';
import axios from 'axios';
import { Config } from 'src/config'; // Adjust this path as needed
import { UserRepository } from '../auth/repository/user.repository';

@Module({
  imports: [],
  controllers: [LocalTipsController],
  providers: [
    LocalTipsService,
    OpenAiService,
    LocalTipsRepository,
    UserRepository,
    CommunityTipRepository,
    {
      provide: 'PRIMARY_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENAI_BASE_URL,
          headers: {
            Authorization: `Bearer ${Config.OPENAI_API_KEY}`,
          },
        });
      },
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENAI_BASE_URL,
          headers: {
            Authorization: `Bearer ${Config.OPENAI_API_KEY}`,
          },
        });
      },
    },
  ],
})
export class LocalTipsModule {}
