// src/modules/local-tips/repository/community-tip.repository.ts
import { EntityRepository, Repository } from 'typeorm';
import { CommunityTip } from '../entity/community-tip.entity';

@EntityRepository(CommunityTip)
export class CommunityTipRepository extends Repository<CommunityTip> {
  async findByCountry(code: string) {
    return this.find({
      where: { countryCode: code.toUpperCase() },
      order: { createdAt: 'DESC' },
    });
  }

  async findVerifiedByCountry(code: string) {
    return this.find({
      where: { countryCode: code.toUpperCase(), isVerified: true },
      order: { createdAt: 'DESC' },
    });
  }
}
