import { AxiosInstance } from 'axios';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { HotelSearchDto } from '../dto/hotel-search.dto';
export declare class HotelbedsService {
    private readonly http;
    private readonly logger;
    constructor(http: AxiosInstance);
    searchHotels(payload: HotelSearchDto): Promise<HotelSearchResult[]>;
}
