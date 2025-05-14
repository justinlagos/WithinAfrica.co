import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsArray,
  ValidateNested,
  IsOptional,
  IsBoolean,
} from 'class-validator';
import { Type } from 'class-transformer';

class CarPassengerDto {
  @ApiProperty({
    description: 'Passenger type (e.g., ADT for adult)',
    example: 'ADT',
  })
  @IsString()
  passengerTypeCode: string;

  @ApiProperty({ description: 'Passenger age', example: 30 })
  @IsNumber()
  age: number;
}

export class CarOfferSearchDto {
  @ApiProperty({ description: 'IATA pickup location code', example: 'CDG' })
  @IsString()
  @IsNotEmpty()
  pickupLocation: string;

  @ApiProperty({ description: 'IATA dropoff location code', example: 'ORY' })
  @IsString()
  @IsNotEmpty()
  dropoffLocation: string;

  @ApiProperty({
    description: 'Pickup date and time (ISO format)',
    example: '2025-08-15T14:00:00',
  })
  @IsDateString()
  pickupDateTime: string;

  @ApiProperty({
    description: 'Dropoff date and time (ISO format)',
    example: '2025-08-17T12:00:00',
  })
  @IsDateString()
  dropoffDateTime: string;

  @ApiProperty({ description: 'Transfer type', example: 'PRIVATE' })
  @IsString()
  transferType: string;

  @ApiProperty({ description: 'Number of passengers', example: 2 })
  @IsNumber()
  passengers: number;

  @ApiProperty({
    description: 'Optional provider code',
    example: 'TXO',
    required: false,
  })
  @IsOptional()
  @IsString()
  providerCodes?: string;

  @ApiProperty({
    description: 'List of passenger characteristics',
    type: [CarPassengerDto],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CarPassengerDto)
  passengerCharacteristics: CarPassengerDto[];

  @ApiProperty({ description: 'Include driver in rental', example: true })
  @IsBoolean()
  includeDriver: boolean;
}
export class CarSearchDto {
  @IsString()
  @IsNotEmpty()
  pickupLocation: string;

  @IsString()
  @IsNotEmpty()
  dropoffLocation: string;

  @IsDateString()
  pickupDateTime: string;

  @IsDateString()
  dropoffDateTime: string;

  @IsBoolean()
  includeDriver: boolean;
}
