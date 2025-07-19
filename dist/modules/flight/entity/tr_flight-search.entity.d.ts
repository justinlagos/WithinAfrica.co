import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class FlightSearch extends BaseEntity {
    from: string;
    to: string;
    departureDate: string;
    returnDate?: string;
    passengers: number;
    travelClass: string;
    userId: string;
}
