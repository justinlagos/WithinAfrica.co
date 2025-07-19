import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { EntityManager } from 'typeorm';
import { Hotel } from '../entity/hotel.entity';
export declare class HotelRepository extends BaseRepository<Hotel> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findById(id: string): Promise<Hotel | null>;
    findByCity(city: string): Promise<Hotel[]>;
    findOneAndUpdateById(id: string, entity: Partial<Hotel>): Promise<Hotel>;
    deleteById(id: string): Promise<{
        status: boolean;
    }>;
    findPaginatedByUser(userId: string, query: PaginatedQuery & {
        status?: string;
    }): Promise<{
        data: Hotel[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
}
