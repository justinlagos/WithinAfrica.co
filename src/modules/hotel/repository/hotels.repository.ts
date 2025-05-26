import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { Hotel } from '../entity/hotel.entity';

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

  async findOneAndUpdateById(
    id: string,
    entity: Partial<Hotel>,
  ): Promise<Hotel> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<Hotel>, entity);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<Hotel>);
  }
  async findPaginatedByUser(userId: string, query: PaginatedQuery & { status?: string }) {
    const where: Record<string, any> = { userId };
  
    if (query.status) {
      where.status = query.status;
    }
  
    return this.findPaginated(
      {
        page: query.page,
        size: query.size,
        order: query.order || 'desc',
        orderBy: query.orderBy || 'createdAt',
        ...query,
      },
      {
        where,
      },
    );
  }
  
}
