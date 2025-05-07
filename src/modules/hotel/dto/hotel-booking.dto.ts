// src/hotels/dto/hotel-booking.dto.ts

import { IsDateString, IsNotEmpty, IsOptional, IsString, IsUUID, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class HotelBookingDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  hotelId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  hotelName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty()
  @IsDateString()
  checkInDate: string;

  @ApiProperty()
  @IsDateString()
  checkOutDate: string;

  @ApiProperty()
  @IsInt()
  numberOfGuests: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  roomType?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  bookingReference?: string;

  @ApiProperty()
  @IsOptional()
  @IsUUID()
  userId?: string;
}
