import { Injectable, Logger } from '@nestjs/common';
import { CommunityTip } from '../entity/community-tip.entity';
import { CommunityTipRepository } from '../repository/community-tip.repository';
import { handleErrorCatch } from 'src/libs/common/helpers/util';

@Injectable()
export class CommunityTipService {
  private readonly logger = new Logger(CommunityTipService.name);

  constructor(
    private readonly repository: CommunityTipRepository,
  ) {}

  async getTipsByCountry(code: string): Promise<CommunityTip[]> {
    this.logger.log(`[getTipsByCountry] -> started for country: ${code}`);
    try {
      const tips = await this.repository.findVerifiedByCountry(code);
      this.logger.log(`[getTipsByCountry] -> found ${tips.length} tips`);
      return tips;
    } catch (error) {
      this.logger.error(`[getTipsByCountry] -> failed for ${code}: ${error.message}`);
      handleErrorCatch(error);
    }
  }

  async addTip(tip: Partial<CommunityTip>): Promise<CommunityTip> {
    this.logger.log(`[addTip] -> creating tip for ${tip.countryCode} by ${tip.submittedBy}`);
    try {
      const entity = this.repository.create(tip);
      const saved = await this.repository.save(entity);
      this.logger.log(`[addTip] -> saved tip with id: ${saved.id}`);
      return saved;
    } catch (error) {
      this.logger.error(`[addTip] -> failed: ${error.message}`);
      handleErrorCatch(error);
    }
  }
}
