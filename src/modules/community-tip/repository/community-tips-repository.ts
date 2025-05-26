import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { CommunityTips } from '../entity/community-tips.entity';

@Injectable()
export class CommunityTipsRepository extends BaseRepository<CommunityTips> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(CommunityTips));
  }

  async findById(id: string): Promise<CommunityTips | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<CommunityTips> });
  }

  async findByCountry(country: string): Promise<CommunityTips[]> {
    return this.findAll({
      where: { country },
      order: { createdAt: 'DESC' },
    });
  }

  async findOneAndUpdateById(
    id: string,
    entity: Partial<CommunityTips>,
  ): Promise<CommunityTips> {
    return this.findOneAndUpdate(
      { id } as FindOptionsWhere<CommunityTips>,
      entity,
    );
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<CommunityTips>);
  }
}
