import { BaseRepository } from 'src/libs/core/base/base.repository';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { PaginatedQuery } from 'src/libs/types/global-types';

export class FlightSearchRepository extends BaseRepository<FlightSearch> {
  constructor(@InjectEntityManager() private readonly em: EntityManager) {
    super(em.getRepository(FlightSearch));
  }

  async findById(id: string): Promise<FlightSearch | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<FlightSearch> });
  }

  async findPaginatedByUser(userId: string, query: PaginatedQuery) {
    return this.findPaginated(
      {
        page: query.page,
        size: query.size,
        order: query.order || 'desc',
        orderBy: query.orderBy || 'createdAt',
        ...query,
      },
      {
        where: { userId },
      },
    );
  }
}
