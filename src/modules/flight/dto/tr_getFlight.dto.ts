import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export enum JourneyType {
  ONE_WAY = 'OneWay',
  ROUND_TRIP = 'RoundTrip',
  MULTI_CITY = 'MultiCity',
}
export class GetFlightDto {
  @ApiProperty({
    description: 'Departure airport code',
    example: 'JFK',
  })
  @IsString()
  from: string;

  @ApiProperty({
    description: 'Arrival airport code',
    example: 'LAX',
  })
  @IsString()
  to: string;

  @ApiProperty({
    description: 'Departure date in YYYY-MM-DD format',
    example: '2023-10-01',
  })
  @IsDateString()
  departureDate: string;

  @ApiProperty({
    description: 'Return date in YYYY-MM-DD format',
    example: '2023-10-15',
  })
  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @ApiProperty({
    description: 'Number of adults',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  adults?: number;

  @ApiProperty({
    description: 'Number of children',
    example: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  children?: number;

  @ApiProperty({
    description: 'Number of infants',
    example: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  infants?: number;

  @ApiProperty({
    description: 'Cabin class (e.g., Economy, Business)',
    example: 'Economy',
  })
  @IsOptional()
  @IsString()
  cabin?: string;

  @ApiProperty({
    description: 'Travel class (e.g., First, Business, Economy)',
    example: 'Economy',
  })
  @IsString()
  travelClass?: string;

  @ApiProperty({
    description: 'Journey type (e.g., OneWay, RoundTrip, MultiCity)',
    enum: JourneyType,
    example: JourneyType.ONE_WAY,
  })
  @IsEnum(JourneyType)
  journeyType: JourneyType;
}
