import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class Car extends BaseEntity {
    userId: string;
    model: string;
    brand: string;
    category: string;
    plateNumber: string;
    pickupLocation: string;
    dropoffLocation: string;
    pickupDateTime: Date;
    dropoffDateTime: Date;
    includeDriver: boolean;
    provider: string;
    bookingReference: string;
    status: string;
    offerId: string;
    orderId: string;
    confirmNbr: string;
    cancellationStatus: string;
    cancelledAt: Date;
}
