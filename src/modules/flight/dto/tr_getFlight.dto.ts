import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  IsNumber,
  
} from 'class-validator';

export enum JourneyType {
  ONE_WAY = 'OneWay',
  ROUND_TRIP = 'RoundTrip',
  MULTI_CITY = 'MultiCity',
}
export class GetFlightDto {
  @ApiProperty({example: 'LOS',required: true,})
  @IsString()
  from: string;

  @ApiProperty({example: 'ABV',required: true,})
  @IsString()
  to: string;

  @ApiProperty({example: '2025-10-10',required: true})
  @IsDateString()
  departureDate: string;

  @ApiProperty({example: '2025-10-10os',required: false,})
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

  @ApiProperty({required: false,})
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

  @IsString()
  @IsOptional()
  nonStop : string


  @IsString()
  @IsOptional()
  currency : string

  
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  size?: number = 10;
  
}
