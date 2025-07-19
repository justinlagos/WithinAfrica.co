import { BaseEntity } from 'src/libs/core/base/baseEntity';
export declare class CarBooking extends BaseEntity {
    userId: string;
    offerId: string;
    orderId: string;
    confirmNbr: string;
    provider: string;
    startLocationCode: string;
    endGeoCode: string;
    transferType: string;
    startDateTime: string;
    passengers: number;
    status: string;
    cancellationReason: string;
    cancelledAt: Date;
}
