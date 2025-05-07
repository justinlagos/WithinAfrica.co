export class HotelBookingDto {
    hotelId: string;
    name: string;
    city: string;
    country: string;
    latitude?: number;
    longitude?: number;
    price: number;
    currency: string;
    checkInDate: string;
    checkOutDate: string;
    guests: number;
    userId: string; 
  }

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
