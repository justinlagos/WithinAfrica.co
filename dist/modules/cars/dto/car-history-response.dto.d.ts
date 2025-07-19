export declare class CarHistoryResponseDto {
    bookingReference: string;
    status: string;
    provider: string;
    pickupDateTime: Date;
    dropoffDateTime: Date;
    durationInHours: number;
    cancelledAt?: Date;
}
