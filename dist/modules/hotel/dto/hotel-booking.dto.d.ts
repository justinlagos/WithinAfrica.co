declare class NameDto {
    title: string;
    firstName: string;
    lastName: string;
}
declare class ContactDto {
    phone: string;
    email: string;
}
declare class GuestAmadeusDto {
    id: number;
    name: NameDto;
    contact: ContactDto;
}
declare class CardDto {
    vendorCode: string;
    cardNumber: string;
    expiryDate: string;
}
declare class PaymentAmadeusDto {
    id: number;
    method: string;
    card: CardDto;
}
declare class RoomDto {
    guestIds: number[];
    paymentId: number;
    specialRequest?: string;
}
export declare class HotelBookingDataDto {
    hotelId: string;
    offerId: string;
    guests: GuestAmadeusDto[];
    payments: PaymentAmadeusDto[];
    rooms: RoomDto[];
    checkInDate: string;
    checkOutDate: string;
}
export declare class HotelBookingWrapperDto {
    data: HotelBookingDataDto;
}
export {};
