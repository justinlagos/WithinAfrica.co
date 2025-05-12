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
export class HotelBookingQueryDto {
  page: number;
  size: number;
  status?: BookingStatus;
}
export class HotelBookingDto {
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  phone?: string;

  cardType: string; // e.g. 'credit'
  cardNumber: string;
  cardExpiryMonth: string; // e.g. '12'
  cardExpiryYear: string;  // e.g. '2026'
  cardHolderName: string;
}

