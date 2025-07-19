import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { FlightSearch } from './tr_flight-search.entity';
import { PassengerDto } from '../dto/passenger.dto';
import { TravelAddOnsDto } from '../dto/travel-addOns.dto';
import { SeatSelectionDto } from '../dto/seat-selection.dto';
import { ExtraOptionsDto } from '../dto/extra-options.dto';
export declare class FlightBooking extends BaseEntity {
    search: FlightSearch;
    bookingReference: string;
    userId: string;
    firstName: string;
    sessionId: string;
    offerId: string;
    lastName: string;
    email: string;
    phone: string;
    passengerDetails: PassengerDto[];
    travelAddOns: TravelAddOnsDto;
    seatSelection: SeatSelectionDto;
    extraOptions: ExtraOptionsDto;
    flightDetails: any;
    departureTime: Date;
    arrivalTime: Date;
    flightOrderId?: string;
}
