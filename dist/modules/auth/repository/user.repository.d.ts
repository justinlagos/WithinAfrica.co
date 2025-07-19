import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { User } from '../entity/user.entity';
export declare class UserRepository extends BaseRepository<User> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
}
