import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { RentalEntity } from 'src/modules/cars/entity/rental.entity';
export declare class RentalRepository extends BaseRepository<RentalEntity> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
}
