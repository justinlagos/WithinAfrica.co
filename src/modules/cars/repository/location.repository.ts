import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { LocationEntity } from '../entity/location.entity';

@Injectable()
export class LocationRepository extends BaseRepository<LocationEntity> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(LocationEntity));
  }

  async findByCountry(country: string): Promise<LocationEntity[]> {
    return this.entityManager.find(LocationEntity, {
      where: { country, isActive: true } as FindOptionsWhere<LocationEntity>
    });
  }

  async findByType(type: string): Promise<LocationEntity[]> {
    return this.entityManager.find(LocationEntity, {
      where: { type, isActive: true } as FindOptionsWhere<LocationEntity>
    });
  }

  async findByName(name: string): Promise<LocationEntity | null> {
    return this.findOne({
      where: { name } as FindOptionsWhere<LocationEntity>
    });
  }

  async findOneAndUpdateById(id: string, entity: Partial<LocationEntity>): Promise<LocationEntity> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<LocationEntity>, entity);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<LocationEntity>);
  }

  async findById(id: string): Promise<LocationEntity | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<LocationEntity> });
  }

  async searchByTerm(country: string, searchTerm: string): Promise<LocationEntity[]> {
    // Use the search method from BaseRepository
    const result = await this.search(
      searchTerm,
      ['name', 'address'], // columns to search in
      'location', // entity alias
      100, // pageSize - using large number to get all results
      1, // currentPage
      { country, isActive: true } as FindOptionsWhere<LocationEntity>
    );
    return result.data;
  }

  async findPaginatedByCountry(country: string, query: PaginatedQuery) {
    return this.findPaginated(
      {
        page: query.page,
        size: query.size,
        order: query.order || 'desc',
        orderBy: query.orderBy || 'createdAt',
        ...query,
      },
      {
        where: {
          country,
          isActive: true
        } as FindOptionsWhere<LocationEntity>,
      },
    );
  }
}