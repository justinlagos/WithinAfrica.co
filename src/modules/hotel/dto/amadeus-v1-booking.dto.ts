// // dto/amadeus-v1-booking.dto.ts
// import { ApiProperty } from '@nestjs/swagger';
// import {
//   IsArray,
//   IsEmail,
//   IsIn,
//   IsInt,
//   IsNotEmpty,
//   IsPhoneNumber,
//   IsOptional,
//   IsString,
//   Matches,
//   IsObject,
//   ValidateNested,
// } from 'class-validator';
// import { Type } from 'class-transformer';
// export class BookingRequestDto {
//     @IsObject()
//     @ValidateNested()
//     @Type(() => BookingDataDto)
//     data: BookingDataDto;
//   }
  
//   class BookingDataDto {
//     @IsString()
//     offerId: string;
  
//     @IsArray()
//     @ValidateNested({ each: true })
//     @Type(() => BookingGuestDto)
//     guests: BookingGuestDto[];
  
//     @IsArray()
//     @ValidateNested({ each: true })
//     @Type(() => BookingPaymentDto)
//     payments: BookingPaymentDto[];
  
//     @IsArray()
//     @ValidateNested({ each: true })
//     @Type(() => BookingRoomDto)
//     rooms: BookingRoomDto[];
//   }
  
//   class BookingGuestDto {
//     @IsInt()
//     id: number;
  
//     @ValidateNested()
//     @Type(() => BookingGuestNameDto)
//     name: BookingGuestNameDto;
  
//     @ValidateNested()
//     @Type(() => BookingGuestContactDto)
//     contact: BookingGuestContactDto;
//   }
  
//   class BookingGuestNameDto {
//     @IsOptional()
//     @IsString()
//     title?: string;
  
//     @IsString()
//     firstName: string;
  
//     @IsString()
//     lastName: string;
//   }
  
//   class BookingGuestContactDto {
//     @IsEmail()
//     email: string;
  
//     @IsString()
//     phone: string;
//   }
  
//   class BookingPaymentDto {
//     @IsInt()
//     id: number;
  
//     @IsString()
//     method: string;
  
//     @ValidateNested()
//     @Type(() => BookingCardDto)
//     card: BookingCardDto;
//   }
  
//   class BookingCardDto {
//     @IsString()
//     vendorCode: string;
  
//     @IsString()
//     cardNumber: string;
  
//     @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, {
//       message: 'expiryDate must be in YYYY-MM format',
//     })
//     expiryDate: string;
//   }
  
//   class BookingRoomDto {
//     @IsArray()
//     guestIds: number[];
  
//     @IsInt()
//     paymentId: number;
  
//     @IsOptional()
//     @IsString()
//     specialRequest?: string;
//   }
  
import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumberString,
  IsString,
  Matches,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class GuestOrderDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  tid: number;

  @ApiProperty({ example: 'MR' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'BOB' })
  @IsString()
  firstName: string;

  @ApiProperty({ example: 'SMITH' })
  @IsString()
  lastName: string;

  @ApiProperty({ example: '+33679278416' })
  @IsString()
  phone: string;

  @ApiProperty({ example: 'bob.smith@email.com' })
  @IsEmail()
  email: string;
}

class TravelAgentContactDto {
  @ApiProperty({ example: 'bob.smith@email.com' })
  @IsEmail()
  email: string;
}

class TravelAgentDto {
  @ApiProperty({ type: () => TravelAgentContactDto })
  @ValidateNested()
  @Type(() => TravelAgentContactDto)
  contact: TravelAgentContactDto;
}

class RoomAssociationDto {
  @ApiProperty({ 
    example: [{ guestReference: '1' }],
    type: 'array',
    items: { type: 'object' }
  })
  @IsArray()
  guestReferences: { guestReference: string }[];

  @ApiProperty({ example: 'H42BAN43WE' })
  @IsString()
  hotelOfferId: string;
}

class PaymentCardInfoDto {
  @ApiProperty({ example: 'VI', enum: ['VI', 'MC', 'AX', 'DC'] })
  @IsIn(['VI','MC','AX','DC'])
  vendorCode: string;

  @ApiProperty({ example: '4151289722471370' })
  @IsString()
  cardNumber: string;

  @ApiProperty({ example: '2026-08' })
  @IsString()
  expiryDate: string;

  @ApiProperty({ example: 'BOB SMITH' })
  @IsString()
  holderName: string;
}

class PaymentCardDto {
  @ApiProperty({ type: () => PaymentCardInfoDto })
  @ValidateNested()
  @Type(() => PaymentCardInfoDto)
  paymentCardInfo: PaymentCardInfoDto;
}

class PaymentOrderDto {
  @ApiProperty({ example: 'CREDIT_CARD' })
  @IsIn(['CREDIT_CARD'])
  method: string;

  @ApiProperty({ type: () => PaymentCardDto })
  @ValidateNested()
  @Type(() => PaymentCardDto)
  paymentCard: PaymentCardDto;
}

export class HotelOrderWrapperDto {
  @ApiProperty({ example: 'hotel-order' })
  @IsString()
  @IsNotEmpty()
  type: 'hotel-order';

  @ApiProperty({ type: () => [GuestOrderDto] })
  @ValidateNested({ each: true })
  @Type(() => GuestOrderDto)
  @IsArray()
  guests: GuestOrderDto[];

  @ApiProperty({ type: () => TravelAgentDto })
  @ValidateNested()
  @Type(() => TravelAgentDto)
  travelAgent: TravelAgentDto;

  @ApiProperty({ type: () => [RoomAssociationDto] })
  @ValidateNested({ each: true })
  @Type(() => RoomAssociationDto)
  @IsArray()
  roomAssociations: RoomAssociationDto[];

  @ApiProperty({ type: () => PaymentOrderDto })
  @ValidateNested()
  @Type(() => PaymentOrderDto)
  payment: PaymentOrderDto;
}