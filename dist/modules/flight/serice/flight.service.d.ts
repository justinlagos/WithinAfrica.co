import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightBookingRepository } from '../repository/flight-booking.repository';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { SelectFlightDto } from '../dto/selectFlight.dto';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { AmadeusService } from '../providers/amadeusService';
import { HttpService } from '@nestjs/axios';
import { FlightOfferRepository } from '../repository/flightOffer.repo';
import { FlightBookingDto } from '../dto/flight-booking.dto';
import { PassengerDto } from '../dto/passenger.dto';
import { TravelAddOnsDto } from '../dto/travel-addOns.dto';
import { SeatSelectionDto } from '../dto/seat-selection.dto';
import { ExtraOptionsDto } from '../dto/extra-options.dto';
export declare class FlightService implements BaseService<FlightBooking> {
    private readonly bookingRepo;
    private readonly amadeusService;
    private readonly offerRepo;
    private readonly http;
    private readonly sleepMode;
    constructor(bookingRepo: FlightBookingRepository, amadeusService: AmadeusService, offerRepo: FlightOfferRepository, http: HttpService);
    create(entity: FlightBooking): Promise<FlightBooking>;
    findAll(): Promise<FlightBooking[]>;
    findById(id: string): Promise<FlightBooking>;
    update(id: string, entity: Partial<FlightBooking>): Promise<FlightBooking>;
    delete(id: string): Promise<void>;
    getFlight(dto: GetFlightDto): Promise<{
        data: FlightOfferDto[];
        pagination: {
            total: number;
            page: number;
            size: number;
        };
    }>;
    selectFlight(payload: SelectFlightDto): Promise<any>;
    findAllBookings(query: PaginatedQuery, userId: string): Promise<{
        data: FlightBooking[];
        pagination: {
            total: number;
            page: number;
            size: number;
        };
    }>;
    findByBookingReference(reference: string, userId: string): Promise<FlightBooking>;
    saveBooking(dto: FlightBookingDto, userId: string): Promise<any>;
    findByIdForUser(id: string, userId: string): Promise<FlightBooking>;
    getBookingWithDetails(bookingId: string, userId: string): Promise<{
        flightDetails: FlightOfferDto;
        passengerDetails: PassengerDto[];
        travelAddOns: TravelAddOnsDto;
        seatSelection: SeatSelectionDto;
        extraOptions: ExtraOptionsDto;
    }>;
    getRawOfferBySessionAndId(sessionId: string, offerId: string): Promise<any>;
    getSeatMap(sessionId: string, offerId: string): Promise<any>;
}
