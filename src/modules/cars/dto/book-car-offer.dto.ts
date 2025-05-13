import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class CarPassengerDto {
  @ApiProperty({ description: 'First name', example: 'John' })
  @IsString()
  firstName: string;

  @ApiProperty({ description: 'Last name', example: 'Doe' })
  @IsString()
  lastName: string;

  @ApiProperty({ description: 'Title', example: 'MR' })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Contacts',
    example: { phoneNumber: '+33123456789', email: 'john@example.com' },
  })
  @IsNotEmpty()
  contacts: {
    phoneNumber: string;
    email: string;
  };

  @ApiProperty({
    description: 'Billing address',
    example: {
      line: '19 Avenue',
      zip: '75007',
      countryCode: 'FR',
      cityName: 'Paris',
    },
  })
  @IsNotEmpty()
  billingAddress: {
    line: string;
    zip: string;
    countryCode: string;
    cityName: string;
  };
}

class CreditCardDto {
  @ApiProperty({ description: 'Card number', example: '4111111111111111' })
  @IsString()
  number: string;

  @ApiProperty({ description: 'Cardholder name', example: 'JOHN DOE' })
  @IsString()
  holderName: string;

  @ApiProperty({ description: 'Vendor code (e.g., VI)', example: 'VI' })
  @IsString()
  vendorCode: string;

  @ApiProperty({ description: 'Expiry date (MMYY)', example: '1026' })
  @IsString()
  expiryDate: string;

  @ApiProperty({ description: 'CVV', example: '123' })
  @IsString()
  cvv: string;
}

export class BookCarOfferDto {
  @ApiProperty({
    description: 'Note to the driver',
    example: 'Please meet at Gate 2',
  })
  @IsString()
  note: string;

  @ApiProperty({ description: 'List of passengers', type: [CarPassengerDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CarPassengerDto)
  passengers: CarPassengerDto[];

  @ApiProperty({ description: 'Payment method and card details' })
  @IsNotEmpty()
  payment: {
    methodOfPayment: string;
    creditCard: CreditCardDto;
  };

  @ApiProperty({
    description: 'Optional extra services',
    required: false,
    example: [{ code: 'EWT', itemId: 'EWT0291' }],
  })
  @IsOptional()
  extraServices?: { code: string; itemId: string }[];

  @ApiProperty({
    description: 'Optional equipment',
    required: false,
    example: [{ code: 'BBS' }],
  })
  @IsOptional()
  equipment?: { code: string }[];

  @ApiProperty({ description: 'Optional corporation details', required: false })
  @IsOptional()
  corporation?: {
    address: {
      line: string;
      zip: string;
      countryCode: string;
      cityName: string;
    };
    info: {
      AU: string;
      CE: string;
    };
  };

  @ApiProperty({
    description: 'Start connected transport segment (optional)',
    required: false,
  })
  @IsOptional()
  startConnectedSegment?: any;

  @ApiProperty({
    description: 'End connected transport segment (optional)',
    required: false,
  })
  @IsOptional()
  endConnectedSegment?: any;
}
