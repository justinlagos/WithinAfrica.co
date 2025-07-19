import { BookingStatus } from 'src/libs/common';
export declare class Hotel {
    id: string;
    hotelId: string;
    offerId: string;
    name: string;
    city: string;
    isWishlisted: boolean;
    country: string;
    latitude: number;
    longitude: number;
    price: number;
    currency: string;
    rating: number;
    amenities: string[];
    description?: string;
    image?: string;
    userId: string;
    checkInDate: string;
    checkOutDate: string;
    numberOfGuests: number;
    roomType: string;
    bookingReference: string;
    createdAt: Date;
    status: BookingStatus;
    updatedAt: Date;
}
