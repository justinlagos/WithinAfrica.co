// src/modules/local-tips/service/community-tip.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CommunityTip } from '../entity/community-tip.entity';
import { CommunityTipRepository } from '../repository/community-tip.repository';
import { handleErrorCatch } from 'src/libs/common/helpers/util';

@Injectable()
export class CommunityTipService {
  constructor(
    @InjectRepository(CommunityTip)
    private readonly repository: CommunityTipRepository,
  ) {}

  async getTipsByCountry(code: string): Promise<CommunityTip[]> {
    try {
      return await this.repository.findVerifiedByCountry(code);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async addTip(tip: Partial<CommunityTip>): Promise<CommunityTip> {
    try {
      const entity = this.repository.create(tip);
      return await this.repository.save(entity);
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
