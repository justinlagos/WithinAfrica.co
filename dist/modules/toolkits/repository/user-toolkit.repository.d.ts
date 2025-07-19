import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { UserToolkit } from '../entity/user-toolkit.entity';
export declare class UserToolkitRepository extends BaseRepository<UserToolkit> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
}
