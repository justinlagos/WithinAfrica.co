import { EntityManager } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { RentalEntity } from '../entity/rental.entity';
export declare class CarRepository extends BaseRepository<RentalEntity> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findByBookingReference(reference: string): Promise<RentalEntity | null>;
    findByUserId(userId: string): Promise<RentalEntity[]>;
    findBookedRentals(): Promise<RentalEntity[]>;
    findOneAndUpdateById(id: string, entity: Partial<RentalEntity>): Promise<RentalEntity>;
    deleteById(id: string): Promise<{
        status: boolean;
    }>;
    findById(id: string): Promise<RentalEntity | null>;
    findPaginatedByUser(userId: string, query: PaginatedQuery): Promise<{
        data: RentalEntity[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
    findPaginatedBookings(query: PaginatedQuery): Promise<{
        data: RentalEntity[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
    findByIdAndUserId(id: string, userId: string): Promise<RentalEntity | null>;
    findActiveUserBookings(userId: string): Promise<RentalEntity[]>;
}
