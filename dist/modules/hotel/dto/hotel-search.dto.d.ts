declare class RoomDto {
    adults: number;
    children: number;
    childAges: number[];
}
export declare class HotelSearchDto {
    destination: string;
    checkInDate: string;
    checkOutDate: string;
    rooms: RoomDto[];
    sortBy?: string;
    priceRange?: string;
    propertyType?: string;
    amenities?: string;
    ratings?: string;
    radius?: number;
    city_name?: string;
    country_name?: string;
    requiredCurrency?: string;
    nationality?: string;
    latitude?: number;
    longitude?: number;
    guests: number;
    page?: number;
    size?: number;
}
export {};
