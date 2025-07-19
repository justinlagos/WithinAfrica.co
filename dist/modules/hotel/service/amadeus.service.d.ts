import { AxiosInstance } from 'axios';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelSearchResult } from '../dto/hotel-booking-type';
import { User } from 'src/modules/auth/entity/user.entity';
import { HotelBookingWrapperDto } from '../dto/hotel-booking.dto';
import { HotelRepository } from 'src/modules/hotel/repository/hotels.repository';
export declare class AmadeusService {
    private readonly amadeusClient;
    private readonly hotelRepository;
    private readonly logger;
    private accessToken;
    private tokenExpiry;
    constructor(amadeusClient: AxiosInstance, hotelRepository: HotelRepository);
    private getAccessToken;
    private generateInvoice;
    searchHotels(payload: HotelSearchDto): Promise<{
        hotels: HotelSearchResult[];
        total: number;
        message?: string;
    }>;
    getHotelRating(hotelId: string): Promise<any>;
    getCitiesByKeyword(keyword: string): Promise<any>;
    getHotelById(hotelId: string): Promise<any>;
    getHotelOffersById(hotelIds: string, query: {
        checkInDate?: string;
        checkOutDate?: string;
        guests?: {
            adults?: number;
            children?: number;
            childAges?: number[];
        }[];
        roomQuantity?: number;
        currency?: string;
    }): Promise<any[]>;
    private formatHotelRooms;
    bookHotel(offerId: string, wrapper: HotelBookingWrapperDto, user: User): Promise<{
        amadeusConfirmation: any;
        localBooking: import("../entity/hotel.entity").Hotel;
        invoice?: undefined;
    } | {
        amadeusConfirmation: {
            message: string;
            error: any;
        };
        localBooking: import("../entity/hotel.entity").Hotel;
        invoice: {
            invoiceId: string;
            customer: string;
            userEmail: string;
            offerId: string;
            hotelId: string;
            amount: string;
            status: string;
            date: string;
        };
    }>;
    getHotelsByCityCode(cityCode: string): Promise<any[]>;
    repriceSingleOffer(offerId: string): Promise<any>;
    bulkRepriceOffers(offerIds: string[]): Promise<any[]>;
}
