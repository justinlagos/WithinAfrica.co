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
}

export class FlightBookingDto {
  @IsString()
  userId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PassengerDto)
  passengerDetails: PassengerDto[];

  @IsString()
  flightId: string; 
}


