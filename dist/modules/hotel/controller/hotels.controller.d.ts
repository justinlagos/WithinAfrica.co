import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { HotelBookingWrapperDto } from '../dto/hotel-booking.dto';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { AmadeusService } from '../service/amadeus.service';
import { HotelsService } from '../service/hotels.service';
export declare class HotelsController {
    private readonly service;
    private readonly amadeusService;
    private readonly logger;
    constructor(service: HotelsService, amadeusService: AmadeusService);
    search(body: HotelSearchDto): Promise<PaginatedResponse<any[]>>;
    getRooms(hotelId: string, query: {
        checkInDate: string;
        checkOutDate: string;
        adults: number;
        children?: number;
    }): Promise<BaseResponse<any>>;
    bookHotel(offerId: string, bookingWrapper: HotelBookingWrapperDto, user: User): Promise<BaseResponse<{
        amadeusConfirmation: any;
        localBooking: import("../entity/hotel.entity").Hotel;
    }>>;
    getBookingHistory(query: PaginatedQuery, status: string, user: User): Promise<PaginatedResponse<import("../entity/hotel.entity").Hotel[]>>;
    cancelBooking(id: string, user: User): Promise<BaseResponse<import("../entity/hotel.entity").Hotel>>;
    autocompleteCity(keyword: string): Promise<BaseResponse<any>>;
    listAutocompleteCities(keyword: string): Promise<BaseResponse<any>>;
    listHotelIdsByCity(cityCode: string): Promise<BaseResponse<{
        hotelId: any;
        name: any;
        latitude: any;
        longitude: any;
    }[]>>;
    getHotelDetails(hotelId: string, checkInDate?: string, checkOutDate?: string, adults?: string, children?: string, childAge?: string, roomQuantity?: string, currency?: string): Promise<BaseResponse<{
        hotelId: any;
        name: any;
        address: any;
        geoCode: any;
        description: any;
        rating: any;
        sentiments: any;
        amenities: any;
        images: any;
        rooms: any[];
    }>>;
}
