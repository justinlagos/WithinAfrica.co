import { FlightService } from '../serice/flight.service';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { AirportService } from '../serice/airport.service';
import { Airport } from '../dto/airtport.dto';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { User } from 'src/modules/auth/entity/user.entity';
import { SelectFlightDto } from '../dto/selectFlight.dto';
import { FlightBookingDto } from '../dto/flight-booking.dto';
import { PassengerDto } from '../dto/passenger.dto';
import { TravelAddOnsDto } from '../dto/travel-addOns.dto';
import { SeatSelectionDto } from '../dto/seat-selection.dto';
import { ExtraOptionsDto } from '../dto/extra-options.dto';
export declare class FlightController {
    private readonly flightService;
    private readonly airportService;
    constructor(flightService: FlightService, airportService: AirportService);
    searchAirports(search: string): Promise<Airport[]>;
    searchFlights(dto: GetFlightDto): Promise<BaseResponse<any>>;
    bookFlight(dto: FlightBookingDto, user: User): Promise<BaseResponse<any>>;
    getBookingById(id: string, user: User): Promise<BaseResponse<{
        flightDetails: FlightOfferDto;
        passengerDetails: PassengerDto[];
        travelAddOns: TravelAddOnsDto;
        seatSelection: SeatSelectionDto;
        extraOptions: ExtraOptionsDto;
    }>>;
    getAllBookings(query: PaginatedQuery, user: User): Promise<PaginatedResponse<FlightBooking[]>>;
    getByReference(ref: string, user: User): Promise<BaseResponse<FlightBooking>>;
    selectFlight(payload: SelectFlightDto): Promise<BaseResponse<any>>;
    getRawOffer(sessionId: string, offerId: string): Promise<BaseResponse<any>>;
    getSeatMappp(sessionId: string, offerId: string): Promise<BaseResponse<any>>;
}
