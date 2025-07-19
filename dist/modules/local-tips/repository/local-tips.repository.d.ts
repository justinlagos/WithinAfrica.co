import { EntityManager } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { LocalTips } from '../entity/local-tips.entity';
export declare class LocalTipsRepository extends BaseRepository<LocalTips> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findByCountryCode(code: string): Promise<LocalTips | null>;
}
