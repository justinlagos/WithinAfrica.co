import { RentalType } from 'src/libs/common/constants/constants';
export declare class SearchRidesDto {
    type: RentalType;
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
    pickupTime: string;
    dropoffDate: string;
    dropoffTime: string;
    includeDriver: boolean;
}
