import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { SavedTip } from '../entity/savedtips.entity';
import { BaseRepository } from 'src/libs/core/base/base.repository';

@Injectable()
export class SavedTipRepository extends BaseRepository<SavedTip> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(SavedTip));
  }

  async deleteByUserAndTip(userId: string, tipId: string): Promise<void> {
    await this.delete({ userId, tipId } as FindOptionsWhere<SavedTip>);
  }
}
