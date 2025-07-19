import { PassengerDto } from './passenger.dto';
import { TravelAddOnsDto } from './travel-addOns.dto';
import { SeatSelectionDto } from './seat-selection.dto';
import { ExtraOptionsDto } from './extra-options.dto';
export declare class FlightBookingDto {
    searchSessionId: string;
    offerId: string;
    passengerDetails: PassengerDto[];
    travelAddOns: TravelAddOnsDto;
    seatSelection: SeatSelectionDto;
    extraOptions: ExtraOptionsDto;
}
