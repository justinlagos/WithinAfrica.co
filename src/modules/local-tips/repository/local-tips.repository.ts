// src/modules/local-tips/repository/local-tips.repository.ts
import { EntityManager } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { LocalTips } from '../entity/local-tips.entity';

export class LocalTipsRepository extends BaseRepository<LocalTips> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(LocalTips));
  }

  async findByCountryCode(code: string): Promise<LocalTips | null> {
    return this.findOne({
      where: { countryCode: code.toUpperCase() },
    });
  }
}
