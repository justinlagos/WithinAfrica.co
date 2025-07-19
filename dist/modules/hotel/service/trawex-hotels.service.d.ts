import { AxiosInstance } from 'axios';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelSearchResult } from '../dto/hotel-booking-type';
export declare class TrawexHotelsService {
    private readonly http;
    private readonly logger;
    constructor(http: AxiosInstance);
    private readonly authParams;
    private mapRoomsToOccupancy;
    searchHotels(dto: HotelSearchDto): Promise<{
        hotels: HotelSearchResult[];
        total: number;
        message?: string;
    }>;
}
