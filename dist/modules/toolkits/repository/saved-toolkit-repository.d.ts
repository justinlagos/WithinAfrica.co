import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { UserSavedToolkit } from '../entity/saved-toolkits.entity';
export declare class SavedToolKitRepository extends BaseRepository<UserSavedToolkit> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
}
