import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class Flights extends BaseEntity {
    fromCity: string;
    fromAirport: string;
    toCity: string;
    toAirport: string;
    fromCountry: string;
    toCountry: string;
    departureDate: Date;
    returnDate?: Date;
    isRoundTrip: boolean;
    isMultiCity: boolean;
    directFlightOnly: boolean;
    flexibleDates: boolean;
    includeNearbyAirports: boolean;
    passengers: number;
    airlineName: string;
    airlineCode: string;
    flightNumber: string;
    price: number;
    departureTime: Date;
    arrivalTime: Date;
    stops: number;
    departureSlot: 'morning' | 'afternoon' | 'evening';
}
