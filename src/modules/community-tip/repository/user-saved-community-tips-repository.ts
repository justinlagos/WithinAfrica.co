import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';

import { BaseRepository } from 'src/libs/core/base/base.repository';
import { USerSavedCommunityTip } from '../entity/user-saved-community-tips.entity';

@Injectable()
export class UserSavedCommunityTipRepository extends BaseRepository<USerSavedCommunityTip> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(USerSavedCommunityTip));
  }

  async deleteByUserAndTip(userId: string, tipId: string): Promise<void> {
    await this.delete({
      userId,
      tipId,
    } as FindOptionsWhere<USerSavedCommunityTip>);
  }
}
