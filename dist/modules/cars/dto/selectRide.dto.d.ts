import { RentalType } from 'src/libs/common/constants/constants';
export declare class SelectRideDto {
    type: RentalType;
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
    pickupTime: string;
    dropoffDate: string;
    dropoffTime: string;
    includeDriver: boolean;
    rideClass: string;
    carName: string;
    carType: string;
    totalSeats: number;
    bagsAccommodation: number;
    hasAirConditioning: boolean;
    price: number;
}
