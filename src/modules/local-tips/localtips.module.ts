// src/modules/local-tips/localtips.module.ts
import { Module } from '@nestjs/common';
import { LocalTipsController } from './controller/local-tips.controller';
import { OpenTripMapService } from './service/opentripmap.service';
import { LocalTipsService } from './service/local-tips.service';
import { CommunityTipService } from './service/community-tip.service';
import { SafetyAdvisoryService } from './service/safety-advisory.service';
import { CustomsInfoService } from './service/customs-info.service';
import { CommsInfoService } from './service/comms-info.service';
import axios from 'axios';

@Module({
  controllers: [LocalTipsController],
  providers: [
    OpenTripMapService,
    LocalTipsService,
    CommunityTipService,
    SafetyAdvisoryService,
    CustomsInfoService,
    CommsInfoService,
    {
      provide: 'PRIMARY_CLIENT',
      useFactory: () => axios.create({
        baseURL: 'https://api.opentripmap.com/0.1/en',
        timeout: 5000,
      }),
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () => axios.create({
        baseURL: 'https://api.opentripmap.com/0.1/en',
        timeout: 5000,
      }),
    },
  ],
})
export class LocalTipsModule {}
