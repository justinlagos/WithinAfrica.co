import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { CountryToolkit } from '../entity/toolkit.entity';
export class ToolkitRepository extends BaseRepository<CountryToolkit> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(CountryToolkit));
  }

  async findById(id: string): Promise<CountryToolkit | null> {
    return this.findOne({ where: { id } });
  }
  async findByCountryCode(countryCode: string): Promise<CountryToolkit | null> {
    return this.findOne({ where: { countryCode } });
  }
  async findByCountry(country: string): Promise<CountryToolkit | null> {
    return this.findOne({ where: { country } });
  }
  async existByCountryCode(countryCode: string): Promise<boolean> {
    return this.exists({ countryCode });
  }

  async existByCountry(country: string): Promise<boolean> {
    return this.exists({ country });
  }

  async findOneAndUpdateById(
    id: string,
    data: Partial<CountryToolkit>,
  ): Promise<CountryToolkit> {
    return this.findOneAndUpdate(
      { id } as FindOptionsWhere<CountryToolkit>,
      data,
    );
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<CountryToolkit>);
  }

  async findPaginated(query: PaginatedQuery) {
    return super.findPaginated({
      page: query.page,
      size: query.size,
      order: query.order || 'desc',
      orderBy: query.orderBy || 'createdAt',
      filter: query.filter,
      filterBy: query.filterBy,
      from: query.from,
      to: query.to,
    });
  }
}
