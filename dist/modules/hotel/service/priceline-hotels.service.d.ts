import { PricelineHotelSearchDto } from '../dto/priceline-hotel-search.dto';
import { PricelineHotelContractDto } from '../dto/priceline-hotel-contract.dto';
import { PricelineHotelBookingDto } from '../dto/priceline-hotel-booking.dto';
export declare class PricelineHotelsService {
    private readonly logger;
    private readonly BASE_URL;
    private readonly REFID;
    private readonly API_KEY;
    private sendGetRequest;
    private sendPostRequest;
    searchHotels(dto: PricelineHotelSearchDto): Promise<any>;
    getContract(dto: PricelineHotelContractDto): Promise<any>;
    bookHotel(dto: PricelineHotelBookingDto): Promise<any>;
}
