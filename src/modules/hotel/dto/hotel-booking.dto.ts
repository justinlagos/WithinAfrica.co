// src/hotels/dto/hotel-booking.dto.ts

import { IsDateString, IsNotEmpty, IsOptional, IsString, IsUUID, IsInt } from 'class-validator';

export class HotelBookingDto {
  @IsUUID()
  @IsNotEmpty()
  hotelId: string;

  @IsString()
  @IsNotEmpty()
  hotelName: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsDateString()
  checkInDate: string;

  @IsDateString()
  checkOutDate: string;

  @IsInt()
  numberOfGuests: number;

  @IsOptional()
  @IsString()
  roomType?: string;

  @IsOptional()
  @IsString()
  bookingReference?: string;

  @IsOptional()
  @IsUUID()
  userId?: string;
}
