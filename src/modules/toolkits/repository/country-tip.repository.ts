import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { CountryTip } from '../entity/toolkit.entity';

@Injectable()
export class CountryTipRepository extends BaseRepository<CountryTip> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(CountryTip));
  }

  async findById(id: string): Promise<CountryTip | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<CountryTip> });
  }

  async findByCountry(country: string): Promise<CountryTip[]> {
    return this.findAll({
      where: { country },
      order: { createdAt: 'DESC' },
    });
  }

  async findOneAndUpdateById(
    id: string,
    entity: Partial<CountryTip>,
  ): Promise<CountryTip> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<CountryTip>, entity);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<CountryTip>);
  }
}
