import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsInt,
  IsNumber,
  IsArray,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class HotelBookingDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  hotelId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  country: string;

  @ApiProperty()
  @IsNumber()
  latitude: number;

  @ApiProperty()
  @IsNumber()
  longitude: number;

  @ApiProperty()
  @IsNumber()
  price: number;

  @ApiProperty()
  @IsString()
  currency: string;

  @ApiProperty()
  @IsNumber()
  rating: number;

  @ApiProperty()
  @IsArray()
  @IsOptional()
  amenities?: string[];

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
  @IsString() // Keep string if you're not validating UUID strictly
  userId?: string;
}
