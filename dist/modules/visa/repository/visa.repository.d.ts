import { BaseRepository } from 'src/libs/core/base/base.repository';
import { Visa } from '../entity/visa.entity';
import { EntityManager } from 'typeorm';
import { PaginatedQuery } from 'src/libs/types/global-types';
export declare class VisaRepository extends BaseRepository<Visa> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findByPassportNumber(passportNumber: string): Promise<Visa | null>;
    findByEmail(email: string): Promise<Visa | null>;
    findOneAndUpdateById(id: string, entity: Partial<Visa>): Promise<Visa>;
    deleteById(id: string): Promise<{
        status: boolean;
    }>;
    findById(id: string): Promise<Visa | null>;
    findPaginatedByUser(email: string, query: PaginatedQuery): Promise<{
        data: Visa[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
}
