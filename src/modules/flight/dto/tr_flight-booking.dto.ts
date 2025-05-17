import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsString, ValidateNested , IsOptional, IsEnum } from 'class-validator';

export class PassengerDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  fullName: string;

  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty()
  @IsString()
  email: string;

  @ApiProperty()
  @IsString()
  phone : string

  @ApiProperty()
  @IsString()
  dateOfBirth: string;

  @ApiProperty()
  @IsString()
  passportNumber: string;

  @ApiProperty()
  @IsString()
  gender: string;

  @IsString()
  title : 'Mr' | 'Mrs' | 'Miss'

  @ApiProperty()
  @IsOptional()
  @IsString()
  nationality: string;

  @IsString() 
  @IsOptional()
  passengerType: 'adult' | 'child' | 'infant';
 
  @IsString()
  @IsOptional()
  passportIssueCountry : string 
  
  @IsString()
  @IsOptional()
  passportExpiryDate : string
}



export class FlightBookingDto {
  @IsString()
  @IsOptional() 
  flightId: string;
  @IsString() 
  @IsOptional()
  fareSourceCode: string;
  @IsString() 
  @IsOptional()
  flightSessionId: string;
  @IsString()
  @IsOptional() 
  bookingReference: string;
  @IsArray() 
  @ValidateNested({ each: true }) @Type(() => PassengerDto)
  passengerDetails: PassengerDto[];
  @IsString()
  @IsOptional() 
  totalAmount: number;
  @IsString()
  @IsOptional() 
  userId: string; 
  @IsString() 
  @IsOptional()
  airlineCode: string;      


}
