import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  Matches,
  ValidateNested,
} from 'class-validator';

class NameDto {
  @ApiProperty({ example: 'MR' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'BOB' })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ example: 'SMITH' })
  @IsString()
  @IsNotEmpty()
  lastName: string;
}

class ContactDto {
  @ApiProperty({ example: '+33679278416' })
  @IsPhoneNumber()
  phone: string;

  @ApiProperty({ example: 'bob.smith@email.com' })
  @IsEmail()
  email: string;
}

class GuestAmadeusDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  id: number;

  @ApiProperty({ type: () => NameDto })
  @ValidateNested()
  @Type(() => NameDto)
  name: NameDto;

  @ApiProperty({ type: () => ContactDto })
  @ValidateNested()
  @Type(() => ContactDto)
  contact: ContactDto;
}

class CardDto {
  @ApiProperty({ example: 'VI', enum: ['VI', 'MC', 'AX', 'DC'] })
  @IsIn(['VI', 'MC', 'AX', 'DC'])
  vendorCode: string;

  @ApiProperty({ example: '4151289722471370' })
  @Matches(/^\d{13,19}$/, {
    message: 'cardNumber must be between 13 and 19 digits',
  })
  cardNumber: string;

  @ApiProperty({ example: '2026-08' })
  @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, {
    message: 'expiryDate must be in YYYY-MM format',
  })
  expiryDate: string;
}

class PaymentAmadeusDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  id: number;

  @ApiProperty({ example: 'creditCard' })
  @IsIn(['creditCard'])
  method: string;

  @ApiProperty({ type: () => CardDto })
  @ValidateNested()
  @Type(() => CardDto)
  card: CardDto;
}

class RoomDto {
  @ApiProperty({ example: [1] })
  @IsArray()
  guestIds: number[];

  @ApiProperty({ example: 1 })
  @IsInt()
  paymentId: number;

  @ApiProperty({ example: 'I will arrive at midnight' })
  @IsString()
  specialRequest?: string;
}

export class HotelBookingDataDto {
  @IsString()
  @ApiProperty({ example: 'HLPAR266' })
  hotelId: string;

  @ApiProperty({ example: 'ZBC0IYFMFV' })
  @IsString()
  offerId: string;

  @ApiProperty({ type: () => [GuestAmadeusDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => GuestAmadeusDto)
  guests: GuestAmadeusDto[];

  @ApiProperty({ type: () => [PaymentAmadeusDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PaymentAmadeusDto)
  payments: PaymentAmadeusDto[];

  @ApiProperty({ type: () => [RoomDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RoomDto)
  rooms: RoomDto[];

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'checkInDate must be in YYYY-MM-DD format',
  })
  checkInDate: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'checkOutDate must be in YYYY-MM-DD format',
  })
  checkOutDate: string;
}

export class HotelBookingWrapperDto {
  @ApiProperty({ type: () => HotelBookingDataDto })
  @ValidateNested()
  @Type(() => HotelBookingDataDto)
  data: HotelBookingDataDto;
}
