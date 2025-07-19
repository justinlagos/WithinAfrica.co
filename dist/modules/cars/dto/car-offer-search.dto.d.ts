declare class CarPassengerDto {
    passengerTypeCode: string;
    age: number;
}
export declare class CarOfferSearchDto {
    pickupLocation: string;
    dropoffLocation: string;
    pickupDateTime: string;
    dropoffDateTime: string;
    transferType: string;
    passengers: number;
    providerCodes?: string;
    passengerCharacteristics: CarPassengerDto[];
    includeDriver: boolean;
}
export declare class CarSearchDto {
    pickupLocation: string;
    dropoffLocation: string;
    pickupDateTime: string;
    dropoffDateTime: string;
    includeDriver: boolean;
}
export {};
