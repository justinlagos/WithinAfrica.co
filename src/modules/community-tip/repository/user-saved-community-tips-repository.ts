import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';

import { BaseRepository } from 'src/libs/core/base/base.repository';
import { UserSavedCommunityTip } from '../entity/user-saved-community-tips.entity';

@Injectable()
export class UserSavedCommunityTipRepository extends BaseRepository<UserSavedCommunityTip> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(UserSavedCommunityTip));
  }

  async deleteByUserAndTip(userId: string, tipId: string): Promise<void> {
    await this.delete({
      userId,
      tipId,
    } as FindOptionsWhere<UserSavedCommunityTip>);
  }
}
