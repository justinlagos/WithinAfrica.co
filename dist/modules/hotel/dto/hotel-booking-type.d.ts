import { BookingStatus } from 'src/libs/common';
export interface HotelSearchResult {
    id: string;
    name: string;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    price: number;
    currency: string;
    rating?: number;
    amenities: string[];
    description?: string;
    image?: string;
}
export declare class HotelBookingQueryDto {
    page: number;
    size: number;
    status?: BookingStatus;
}
export declare class HotelBookingDtoType {
    travelAgentEmail: string;
    guests: {
        tid: number;
        title: string;
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
    }[];
    roomAssociations: {
        guestReferences: {
            guestReference: string;
        }[];
        hotelOfferId: string;
    }[];
    payment: {
        method: string;
        paymentCard: {
            paymentCardInfo: {
                vendorCode: string;
                cardNumber: number;
                expiryDate: Date;
                holderName: string;
            };
        };
    };
}
export declare class HotelBookingDto {
    guestFirstName: string;
    guestLastName: string;
    guestEmail: string;
    phone?: string;
    cardType: string;
    cardNumber: string;
    cardExpiryMonth: string;
    cardExpiryYear: string;
    cardHolderName: string;
}
