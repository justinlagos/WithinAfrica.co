declare class CarPassengerDto {
    firstName: string;
    lastName: string;
    title: string;
    contacts: {
        phoneNumber: string;
        email: string;
    };
    billingAddress: {
        line: string;
        zip: string;
        countryCode: string;
        cityName: string;
    };
}
declare class CreditCardDto {
    number: string;
    holderName: string;
    vendorCode: string;
    expiryDate: string;
    cvv: string;
}
export declare class BookCarOfferDto {
    note: string;
    passengers: CarPassengerDto[];
    payment: {
        methodOfPayment: string;
        creditCard: CreditCardDto;
    };
    extraServices?: {
        code: string;
        itemId: string;
    }[];
    equipment?: {
        code: string;
    }[];
    corporation?: {
        address: {
            line: string;
            zip: string;
            countryCode: string;
            cityName: string;
        };
        info: {
            AU: string;
            CE: string;
        };
    };
    startConnectedSegment?: any;
    endConnectedSegment?: any;
}
export {};
