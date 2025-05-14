import { IsString , IsNotEmpty, IsArray, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class PassengerDto {
  @IsString()
  fullName: string;

  @IsString()
  gender: string;

  @IsString()
  dateOfBirth: string;

  @IsString()
  passportNumber: string;

  @IsString()
  nationality: string;

  @IsString()
  email : string

  @IsString()
  phone : string

  @IsString() 
  passengerType: 'adult' | 'child' | 'infant';

  @IsString()
  title : string
 
  @IsString()
  passportIssueCountry : string

  @IsString()
  passportExpiryDate : string

}

export class FlightBookingDto {
  @IsString() 
  flightId: string;
  @IsString() 
  fareSourceCode: string;
  @IsString() 
  flightSessionId: string;
  @IsString() 
  bookingReference: string;
  @IsArray() 
  @ValidateNested({ each: true }) @Type(() => PassengerDto)
  passengerDetails: PassengerDto[];
  @IsString() 
  totalAmount: number;
  @IsString() 
  userId: string; 
  @IsString() 
  airlineCode: string;      

}


