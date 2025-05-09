// src/modules/local-tips/service/local-tips.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LocalTips } from '../entity/local-tips.entity';
import { LocalTipsRepository } from '../repository/local-tips.repository';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { SafetyAdvisoryService } from './safety-advisory.service';
import { CustomsInfoService } from './customs-info.service';
import { CommsInfoService } from './comms-info.service';

@Injectable()
export class LocalTipsService {
  constructor(
    @InjectRepository(LocalTips)
    private readonly repository: LocalTipsRepository,
    private readonly safetyService: SafetyAdvisoryService,
    private readonly customsService: CustomsInfoService,
    private readonly commsService: CommsInfoService,
  ) {}

  async getByCountryCode(code: string): Promise<LocalTips> {
    try {
      const found = await this.repository.findByCountryCode(code);
      if (found) return found;

      // fallback if not found
      const [safety, customs, comms] = await Promise.all([
        this.safetyService.getSafetyRating(code),
        this.customsService.getCustomsExtract(code),
        this.commsService.getCommsInfo(code),
      ]);

      return {
        id: null,
        countryCode: code,
        safety,
        customs,
        communication: comms,
        transport: 'No transport info available yet.',
        foodNotes: 'No food notes available yet.',
      } as LocalTips;
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
