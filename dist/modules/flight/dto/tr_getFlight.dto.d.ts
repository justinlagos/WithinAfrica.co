export declare enum JourneyType {
    ONE_WAY = "OneWay",
    ROUND_TRIP = "RoundTrip",
    MULTI_CITY = "MultiCity"
}
export declare class GetFlightDto {
    from: string;
    to: string;
    departureDate: string;
    returnDate?: string;
    adults?: number;
    children?: number;
    infants?: number;
    cabin?: string;
    travelClass?: string;
    journeyType: JourneyType;
    nonStop: string;
    currency: string;
    page?: number;
    size?: number;
}
