import { BaseRepository } from 'src/libs/core/base/base.repository';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { EntityManager } from 'typeorm';
export declare class FlightBookingRepository extends BaseRepository<FlightBooking> {
    private readonly em;
    constructor(em: EntityManager);
    findAllBookings(): Promise<FlightBooking[]>;
    findById(id: string): Promise<FlightBooking | null>;
    findByBookingReference(ref: string): Promise<FlightBooking | null>;
    findPaginatedByUser(userId: string, query: any): Promise<{
        data: FlightBooking[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
}
