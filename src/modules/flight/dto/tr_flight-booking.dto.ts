import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsString, ValidateNested , IsOptional, IsEnum } from 'class-validator';

export class PassengerDto {
  @ApiProperty({required: false,})
  @IsOptional()
  @IsString()
  fullName: string;

  @ApiProperty({example: 'James',required: true,})
  @IsString()
  firstName: string;

  @ApiProperty({example: 'Boluwatife',required: true,})
  @IsString()
  lastName: string;

  @ApiProperty({example: 'example@gmail.com',required: true,})
  @IsString()
  email: string;

  @ApiProperty({example: '+2349900887765',required: true,})
  @IsString()
  phone : string

  @ApiProperty({example: '03-09-2000',required: true,})
  @IsString()
  dateOfBirth: string;

  @ApiProperty({example: '00199',required: true,})
  @IsString()
  passportNumber: string;

  @ApiProperty({example: 'Male',required: true,})
  @IsString()
  gender: string;
  
  @ApiProperty({example: 'Mr',required: true,})
  @IsString()
  title : 'Mr' | 'Mrs' | 'Miss'

  @ApiProperty({example: 'Nigerian',required: false,})
  @IsOptional()
  @IsString()
  nationality: string;
  
  @ApiProperty({example: 'adult',required: false,})
  @IsString() 
  @IsOptional()
  passengerType: 'adult' | 'child' | 'infant';
 
    
  @ApiProperty({example: 'Nigeria',required: false,})
  @IsString()
  @IsOptional()
  passportIssueCountry : string 
  
  @ApiProperty({example: '2025-09-03',required: true,})
  @IsString()
  @IsOptional()
  passportExpiryDate : string
}



export class FlightBookingDto {
  @ApiProperty({example: 'ASJDHJ1',required: false,})
  @IsString()
  @IsOptional() 
  flightId: string;

  @ApiProperty({example: 'SHDHDHDSJDLLKI290',required: false,})
  @IsString() 
  @IsOptional()
  fareSourceCode: string;
 
  @ApiProperty({example: '0019SHDSHDJDHJ1',required: false,})
  @IsString() 
  @IsOptional()
  flightSessionId: string;
 
  @ApiProperty({example: 'SS66171HHS',required: true,})
  @IsString()
  @IsOptional() 
  bookingReference: string;
  
  @ApiProperty({required: true,})
  @IsArray() 
  @ValidateNested({ each: true }) @Type(() => PassengerDto)
  passengerDetails: PassengerDto[];
  
  @ApiProperty({example: '250000',required: false,})
  @IsString()
  @IsOptional() 
  totalAmount: number;
  
  @ApiProperty({example: 'ASJDHJ1',required: false,})
  @IsString()
  @IsOptional() 
  userId: string; 
  
  @ApiProperty({example: 'ASJDHJ1',required: false,})
  @IsString() 
  @IsOptional()
  airlineCode: string;      


}
