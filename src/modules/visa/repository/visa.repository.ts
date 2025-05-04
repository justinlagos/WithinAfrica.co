import { BaseRepository } from 'src/libs/core/base/base.repository';
import { Visa } from '../entity/visa.entity';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { PaginatedQuery } from 'src/libs/types/global-types';

export class VisaRepository extends BaseRepository<Visa> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(Visa));
  }

  async findByPassportNumber(passportNumber: string): Promise<Visa | null> {
    return this.findOne({ where: { passportNumber } });
  }

  async findByEmail(email: string): Promise<Visa | null> {
    return this.findOne({ where: { email } });
  }

  async findOneAndUpdateById(id: string, entity: Partial<Visa>): Promise<Visa> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<Visa>, entity);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<Visa>);
  }

  async findById(id: string): Promise<Visa | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<Visa> });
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
        where: {
          userId,
        },
      },
    );
  }
}
