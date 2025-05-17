// dto/amadeus-v1-booking.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsPhoneNumber,
  IsOptional,
  IsString,
  Matches,
  IsObject,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
export class BookingRequestDto {
    @IsObject()
    @ValidateNested()
    @Type(() => BookingDataDto)
    data: BookingDataDto;
  }
  
  class BookingDataDto {
    @IsString()
    offerId: string;
  
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => BookingGuestDto)
    guests: BookingGuestDto[];
  
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => BookingPaymentDto)
    payments: BookingPaymentDto[];
  
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => BookingRoomDto)
    rooms: BookingRoomDto[];
  }
  
  class BookingGuestDto {
    @IsInt()
    id: number;
  
    @ValidateNested()
    @Type(() => BookingGuestNameDto)
    name: BookingGuestNameDto;
  
    @ValidateNested()
    @Type(() => BookingGuestContactDto)
    contact: BookingGuestContactDto;
  }
  
  class BookingGuestNameDto {
    @IsOptional()
    @IsString()
    title?: string;
  
    @IsString()
    firstName: string;
  
    @IsString()
    lastName: string;
  }
  
  class BookingGuestContactDto {
    @IsEmail()
    email: string;
  
    @IsString()
    phone: string;
  }
  
  class BookingPaymentDto {
    @IsInt()
    id: number;
  
    @IsString()
    method: string;
  
    @ValidateNested()
    @Type(() => BookingCardDto)
    card: BookingCardDto;
  }
  
  class BookingCardDto {
    @IsString()
    vendorCode: string;
  
    @IsString()
    cardNumber: string;
  
    @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, {
      message: 'expiryDate must be in YYYY-MM format',
    })
    expiryDate: string;
  }
  
  class BookingRoomDto {
    @IsArray()
    guestIds: number[];
  
    @IsInt()
    paymentId: number;
  
    @IsOptional()
    @IsString()
    specialRequest?: string;
  }
  