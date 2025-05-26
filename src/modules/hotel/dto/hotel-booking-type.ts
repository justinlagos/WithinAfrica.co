import { BookingStatus } from 'src/libs/common';
import { ValidateNested } from 'class-validator';
import { HotelBookingWrapperDto } from './hotel-booking.dto';
import { Type } from 'class-transformer';
import { IsEnum, IsOptional, IsNumber } from 'class-validator';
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
  @IsNumber()
  page: number;

  @IsNumber()
  size: number;

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;
}
export class HotelBookingDtoType {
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
    guestReferences: { guestReference: string }[];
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
export class HotelBookingDto {
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  phone?: string;

  cardType: string; // e.g. 'credit'
  cardNumber: string;
  cardExpiryMonth: string; // e.g. '12'
  cardExpiryYear: string; // e.g. '2026'
  cardHolderName: string;
}
