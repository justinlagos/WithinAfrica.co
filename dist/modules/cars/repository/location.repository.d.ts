import { EntityManager } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { LocationEntity } from '../entity/location.entity';
export declare class LocationRepository extends BaseRepository<LocationEntity> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findByCountry(country: string): Promise<LocationEntity[]>;
    findByType(type: string): Promise<LocationEntity[]>;
    findByName(name: string): Promise<LocationEntity | null>;
    findOneAndUpdateById(id: string, entity: Partial<LocationEntity>): Promise<LocationEntity>;
    deleteById(id: string): Promise<{
        status: boolean;
    }>;
    findById(id: string): Promise<LocationEntity | null>;
    searchByTerm(country: string, searchTerm: string): Promise<LocationEntity[]>;
    findPaginatedByCountry(country: string, query: PaginatedQuery): Promise<{
        data: LocationEntity[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
}
