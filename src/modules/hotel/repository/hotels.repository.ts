// src/hotels/repository/hotels.repository.ts

import { BaseRepository } from 'src/libs/core/base/base.repository';
import { Hotel } from '../entity/hotel.entity';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { PaginatedQuery } from 'src/libs/types/global-types';

export class HotelRepository extends BaseRepository<Hotel> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(Hotel));
  }

  async findById(id: string): Promise<Hotel | null> {
    return this.findOne({ where: { id } });
  }

  async findByCity(city: string): Promise<Hotel[]> {
    return this.findAll({ where: { city } });
  }

  async findOneAndUpdateById(id: string, entity: Partial<Hotel>): Promise<Hotel> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<Hotel>, entity);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<Hotel>);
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
