import { BaseRepository } from 'src/libs/core/base/base.repository';
import { Car } from '../entity/car.entity';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { PaginatedQuery } from 'src/libs/types/global-types';

export class CarRepository extends BaseRepository<Car> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(Car));
  }

  async findByPlateNumber(plateNumber: string): Promise<Car | null> {
    return this.findOne({ where: { plateNumber } });
  }

  async findByCategory(category: string): Promise<Car[] | null> {
    return this.findAll({ where: { category } });
  }

  async findOneAndUpdateById(id: string, entity: Partial<Car>): Promise<Car> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<Car>, entity);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<Car>);
  }

  async findById(id: string): Promise<Car | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<Car> });
  }

  async findPaginatedByProvider(provider: string, query: PaginatedQuery) {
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
          provider,
        },
      },
    );
  }
}
