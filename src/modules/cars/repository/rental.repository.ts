import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { RentalEntity } from 'src/modules/cars/entity/rental.entity';

export class RentalRepository extends BaseRepository<RentalEntity> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(RentalEntity));
  }
}
