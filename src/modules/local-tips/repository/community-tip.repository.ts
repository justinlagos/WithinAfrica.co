import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindManyOptions } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { CommunityTip } from '../entity/community-tip.entity';

export class CommunityTipRepository extends BaseRepository<CommunityTip> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(CommunityTip));
  }

  async findByCountry(code: string): Promise<CommunityTip[]> {
    return this['entity'].find({
      where: { countryCode: code.toUpperCase() },
      order: { createdAt: 'DESC' },
    });
  }

  async findVerifiedByCountry(code: string): Promise<CommunityTip[]> {
    return this['entity'].find({
      where: {
        countryCode: code.toUpperCase(),
        isVerified: true,
      },
      order: { createdAt: 'DESC' },
    });
  }
}
