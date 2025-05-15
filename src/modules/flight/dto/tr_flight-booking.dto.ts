import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsString, ValidateNested } from 'class-validator';

export class PassengerDto {
  @ApiProperty()
  @IsString()
  fullName: string;

  @ApiProperty()
  @IsString()
  gender: string;

  @ApiProperty()
  @IsString()
  dateOfBirth: string;

  @ApiProperty()
  @IsString()
  passportNumber: string;

  @ApiProperty()
  @IsString()
  nationality: string;

  @ApiProperty()
  @IsString()
  email: string;

  @ApiProperty()
  @IsString()
  phone: string;

  @IsString()
  passengerType: 'adult' | 'child' | 'infant';

  @IsString()
  title: string;

  @IsString()
  passportIssueCountry: string;

  @IsString()
  passportExpiryDate: string;
}

export class FlightBookingDto {
  @ApiProperty()
  @IsString()
  flightId: string;

  @ApiProperty()
  @IsString()
  fareSourceCode: string;

  @ApiProperty()
  @IsString()
  flightSessionId: string;

  @ApiProperty()
  @IsString()
  bookingReference: string;

  @ApiProperty()
  @IsArray()
  @ValidateNested({ each: true })
  @ApiProperty({ type: () => PassengerDto, isArray: true })
  @Type(() => PassengerDto)
  passengerDetails: PassengerDto[];

  @ApiProperty()
  @IsString()
  totalAmount: number;

  @ApiProperty()
  @IsString()
  userId: string;

  @ApiProperty()
  @IsString()
  airlineCode: string;
}
