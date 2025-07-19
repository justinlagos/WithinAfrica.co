declare class GuestOrderDto {
    tid: number;
    title: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
}
declare class TravelAgentContactDto {
    email: string;
}
declare class TravelAgentDto {
    contact: TravelAgentContactDto;
}
declare class RoomAssociationDto {
    guestReferences: {
        guestReference: string;
    }[];
    hotelOfferId: string;
}
declare class PaymentCardInfoDto {
    vendorCode: string;
    cardNumber: string;
    expiryDate: string;
    holderName: string;
}
declare class PaymentCardDto {
    paymentCardInfo: PaymentCardInfoDto;
}
declare class PaymentOrderDto {
    method: string;
    paymentCard: PaymentCardDto;
}
export declare class HotelOrderWrapperDto {
    type: 'hotel-order';
    guests: GuestOrderDto[];
    travelAgent: TravelAgentDto;
    roomAssociations: RoomAssociationDto[];
    payment: PaymentOrderDto;
}
export {};
