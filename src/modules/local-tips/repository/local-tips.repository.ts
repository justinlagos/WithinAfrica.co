// src/modules/local-tips/repository/local-tips.repository.ts
import { EntityRepository, Repository } from 'typeorm';
import { LocalTips } from '../entity/local-tips.entity';

@EntityRepository(LocalTips)
export class LocalTipsRepository extends Repository<LocalTips> {
  async findByCountryCode(code: string): Promise<LocalTips | null> {
    return this.findOne({ where: { countryCode: code.toUpperCase() } });
  }
}
