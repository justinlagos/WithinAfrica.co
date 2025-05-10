import { Injectable, Logger } from '@nestjs/common';
import { LocalTips } from '../entity/local-tips.entity';
import { LocalTipsRepository } from '../repository/local-tips.repository';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { SafetyAdvisoryService } from './safety-advisory.service';
import { CustomsInfoService } from './customs-info.service';
import { CommsInfoService } from './comms-info.service';

@Injectable()
export class LocalTipsService {
  private readonly logger = new Logger(LocalTipsService.name);

  constructor(
    private readonly repository: LocalTipsRepository,
    private readonly safetyService: SafetyAdvisoryService,
    private readonly customsService: CustomsInfoService,
    private readonly commsService: CommsInfoService,
  ) {}

  async getByCountryCode(code: string): Promise<LocalTips> {
    this.logger.log(`[getByCountryCode] -> started for country: ${code}`);
    try {
      const found = await this.repository.findByCountryCode(code);

      if (found) {
        this.logger.log(`[getByCountryCode] -> static entry found for ${code}`);
        return found;
      }

      this.logger.warn(`[getByCountryCode] -> no static entry found for ${code}, using fallbacks`);

      const [safety, customs, comms] = await Promise.all([
        this.safetyService.getSafetyRating(code),
        this.customsService.getCustomsExtract(code),
        this.commsService.getCommsInfo(code),
      ]);

      this.logger.log(`[getByCountryCode] -> fallback complete for ${code}`);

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
      this.logger.error(`[getByCountryCode] -> failed for ${code}: ${error.message}`);
      handleErrorCatch(error);
    }
  }
}
