// import { IsString, IsArray, ValidateNested } from 'class-validator';
// import { Type } from 'class-transformer';

// class PassengerInfo {
//   @IsString()
//   fullName: string;

//   @IsString()
//   gender: string;

//   @IsString()
//   dateOfBirth: string;
// }

// export class FlightBookingDto {
//   @IsString()
//   selectionId: string;

//   @IsArray()
//   @ValidateNested({ each: true })
//   @Type(() => PassengerInfo)
//   passengers: PassengerInfo[];
// }

import { IsString, IsNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class PassengerDto {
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
}

export class FlightBookingDto {
  @IsString()
  searchId: string;

  @IsString()
  userId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PassengerDto)
  passengerDetails: PassengerDto[];

  @IsString()
  flightId: string; 
}


