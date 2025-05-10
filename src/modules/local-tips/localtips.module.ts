// src/modules/local-tips/localtips.module.ts
import { Module } from '@nestjs/common';
import axios from 'axios';
import { Config } from 'src/config';
import { LocalTipsController } from './controller/local-tips.controller';
import { OpenTripMapService } from './service/opentripmap.service';
import { LocalTipsService } from './service/local-tips.service';
import { CommunityTipService } from './service/community-tip.service';
import { SafetyAdvisoryService } from './service/safety-advisory.service';
import { CustomsInfoService } from './service/customs-info.service';
import { CommsInfoService } from './service/comms-info.service';
import { LocalTipsRepository } from './repository/local-tips.repository';
import { CommunityTipRepository } from './repository/community-tip.repository';
import { EntityManager } from 'typeorm';

@Module({
  imports: [],
  controllers: [LocalTipsController],
  providers: [
    // Core services
    OpenTripMapService,
    LocalTipsService,
    CommunityTipService,
    SafetyAdvisoryService,
    CustomsInfoService,
    CommsInfoService,

    // Custom repositories (using factory pattern)
    {
      provide: LocalTipsRepository,
      inject: [EntityManager],
      useFactory: (em: EntityManager) => new LocalTipsRepository(em),
    },
    {
      provide: CommunityTipRepository,
      inject: [EntityManager],
      useFactory: (em: EntityManager) => new CommunityTipRepository(em),
    },

    // API clients using config
    {
      provide: 'PRIMARY_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENTRIPMAP_BASE_URL,
          params: {
            apikey: Config.OPENTRIPMAP_API_KEY,
          },
          timeout: 10000,
        });
      },
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENTRIPMAP_BASE_URL,
          params: {
            apikey: Config.OPENTRIPMAP_API_KEY,
          },
          timeout: 10000,
        });
      },
    },
  ],
})
export class LocalTipsModule {}
