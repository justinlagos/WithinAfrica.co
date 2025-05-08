import { ApiProperty,ApiPropertyOptional } from '@nestjs/swagger'; 
import { IsDateString, IsString, IsNumber, IsOptional ,IsInt , Min  } from 'class-validator';
import { Type }              from 'class-transformer';


export class SearchFlightDto {
  @ApiProperty()
  @IsString()
  fromAirport: string;

  @ApiProperty()
  @IsString()
  toAirport: string;

  @ApiProperty()
  @IsDateString()
  departureDate: string;

  @ApiPropertyOptional({ required: false })
  @IsDateString()
  @IsOptional()
  returnDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  adults: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  children?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  infants?: number;

  @ApiPropertyOptional()
  @IsString()
  cabinClass?: 'economy' | 'business' | 'first' | 'premium_economy';
}
