import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { HttpService } from '@nestjs/axios';
import { FlightOfferRepository } from '../repository/flightOffer.repo';
import { FlightBookingDto } from '../dto/flight-booking.dto';
export declare class AmadeusService {
    private readonly http;
    private readonly offerRepo;
    private logger;
    constructor(http: HttpService, offerRepo: FlightOfferRepository);
    fetchToken(): Promise<string>;
    getFlightOffers(dto: GetFlightDto): Promise<FlightOfferDto[]>;
    priceFlightOffer(rawOffer: any, token: string): Promise<any>;
    bookFlightOrder(pricedOffer: any, dto: FlightBookingDto, token: string): Promise<any>;
    mapRawOfferToDto(raw: any, sessionId: string, locationsDict: Record<string, {
        cityCode?: string;
        countryCode?: string;
    }>, carriersDict: Record<string, string>): FlightOfferDto;
    private extractLocations;
    private extractCarriers;
    getSeatMap(flightOrderId: string, token: string): Promise<any>;
    getSeatMapBeforeBooking(rawOffer: any, token: string): Promise<any>;
}
