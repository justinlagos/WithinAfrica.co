import { RentalType } from 'src/libs/common/constants/constants';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class RentalEntity extends BaseEntity {
    type: RentalType;
    pickupDate: Date;
    bookingReference: string;
    pickupTime: string;
    dropoffDate: Date;
    dropoffTime: string;
    includeDriver: boolean;
    userId: string;
    email: string;
    firstName: string;
    lastName: string;
    title: string;
    phoneNumber: string;
    dateOfBirth: Date;
    rideClass: string;
    carName: string;
    totalSeats: number;
    carType: string;
    bagsAccommodation: number;
    hasAirConditioning: boolean;
    price: number;
    status: string;
}
