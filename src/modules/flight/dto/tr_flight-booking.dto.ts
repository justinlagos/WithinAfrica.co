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
