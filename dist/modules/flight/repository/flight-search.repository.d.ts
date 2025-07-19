import { BaseRepository } from 'src/libs/core/base/base.repository';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { EntityManager } from 'typeorm';
import { PaginatedQuery } from 'src/libs/types/global-types';
export declare class FlightSearchRepository extends BaseRepository<FlightSearch> {
    private readonly em;
    constructor(em: EntityManager);
    findById(id: string): Promise<FlightSearch | null>;
    findPaginatedByUser(userId: string, query: PaginatedQuery): Promise<{
        data: FlightSearch[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
}
