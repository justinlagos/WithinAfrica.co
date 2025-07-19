import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { Hotel } from '../entity/hotel.entity';
import { HotelRepository } from '../repository/hotels.repository';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { AmadeusService } from './amadeus.service';
import { TrawexHotelsService } from './trawex-hotels.service';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { HotelBookingWrapperDto } from '../dto/hotel-booking.dto';
import { User } from 'src/modules/auth/entity/user.entity';
export declare class HotelsService implements BaseService<Hotel> {
    private readonly hotelRepository;
    private readonly amadeusService;
    private readonly trawexService;
    private readonly logger;
    constructor(hotelRepository: HotelRepository, amadeusService: AmadeusService, trawexService: TrawexHotelsService);
    create(entity: Hotel): Promise<Hotel>;
    findAll(): Promise<Hotel[]>;
    update(id: string, entity: Partial<Hotel>): Promise<Hotel>;
    delete(id: string): Promise<void>;
    findById(id: string): Promise<Hotel>;
    findPaginated(query: PaginatedQuery): Promise<{
        data: Hotel[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
    findByCity(city: string): Promise<Hotel[]>;
    searchHotels(dto: HotelSearchDto): Promise<{
        hotels: HotelSearchResult[];
        total: number;
        message?: string;
    }>;
    persistBookHotel(hotel: Partial<Hotel>): Promise<Hotel>;
    getBookingsByUser(userId: string, query: PaginatedQuery & {
        status?: string;
    }): Promise<{
        data: Hotel[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
    cancelBooking(id: string, userId: string): Promise<Hotel>;
    autocompleteCity(keyword: string): Promise<any>;
    getCitySuggestions(keyword: string): Promise<any>;
    getHotelDetailsById(hotelId: string, query: {
        checkInDate: string;
        checkOutDate: string;
        guests: {
            adults: number;
            children?: number;
            childAges?: number[];
        }[];
        roomQuantity?: number;
        currency?: string;
    }): Promise<{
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
    }>;
    getHotelRooms(hotelId: string, query: {
        checkInDate: string;
        checkOutDate: string;
        adults: number;
        children?: number;
    }): Promise<any>;
    bookHotelOffer(offerId: string, dto: HotelBookingWrapperDto, user: User): Promise<{
        message: string;
        confirmation: any;
        local: Hotel;
    }>;
    getRawHotelsByCity(cityCode: string): Promise<{
        hotelId: any;
        name: any;
        latitude: any;
        longitude: any;
    }[]>;
}
