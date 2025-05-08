import { ApiProperty } from '@nestjs/swagger'; 
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateFlightDto {
  @ApiProperty({ example: 'LOS' })
  @IsString()
  fromAirport: string;

  @ApiProperty({ example: 'JFK' })
  @IsString()
  toAirport: string;

  @ApiProperty({ example: '2025-08-10' })
  @IsDateString()
  departureDate: string;

  @ApiProperty({ example: '2025-08-20', required: false })
  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isRoundTrip: boolean;

  @ApiProperty({ example: false })
  @IsBoolean()
  isMultiCity: boolean;

  @ApiProperty({ example: true })
  @IsBoolean()
  directFlightOnly: boolean;

  @ApiProperty({ example: false })
  @IsBoolean()
  flexibleDates: boolean;

  @ApiProperty({ example: true })
  @IsBoolean()
  includeNearbyAirports: boolean;

  @ApiProperty({ example: 2 })
  @IsNumber()
  passengers: number;

  @ApiProperty({ example: 'Delta Airlines' })
  @IsString()
  airlineName: string;

  @ApiProperty({ example: 'DL' })
  @IsString()
  airlineCode: string;

  @ApiProperty({ example: 'DL405' })
  @IsString()
  flightNumber: string;

  @ApiProperty({ example: 850.50 })
  @IsNumber()
  price: number;

  @ApiProperty({ example: '2025-08-10T08:00:00Z' })
  @IsDateString()
  departureTime: string;

  @ApiProperty({ example: '2025-08-10T16:00:00Z' })
  @IsDateString()
  arrivalTime: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  stops: number;

  @ApiProperty({
    example: 'morning',
    enum: ['morning', 'afternoon', 'evening'],
    required: false,
  })
  @IsOptional()
  @IsEnum(['morning', 'afternoon', 'evening'])
  departureSlot?: 'morning' | 'afternoon' | 'evening';
}
