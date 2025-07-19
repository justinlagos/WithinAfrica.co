import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { EntityManager } from 'typeorm';
import { CountryToolkit } from '../entity/toolkit.entity';
export declare class ToolkitRepository extends BaseRepository<CountryToolkit> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findById(id: string): Promise<CountryToolkit | null>;
    findByCountryCode(countryCode: string): Promise<CountryToolkit | null>;
    findByCountry(country: string): Promise<CountryToolkit | null>;
    existByCountryCode(countryCode: string): Promise<boolean>;
    existByCountry(country: string): Promise<boolean>;
    findOneAndUpdateById(id: string, data: Partial<CountryToolkit>): Promise<CountryToolkit>;
    deleteById(id: string): Promise<{
        status: boolean;
    }>;
    findPaginated(query: PaginatedQuery): Promise<{
        data: CountryToolkit[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
}
