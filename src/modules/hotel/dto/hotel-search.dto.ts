import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

class RoomDto {
  @IsInt()
  @Min(1)
  @ApiProperty({ description: 'Number of adults in the room' })
  adults: number;

  @IsInt()
  @Min(0)
  @ApiProperty({
    description: 'Number of children in the room (ignored by Amadeus)',
  })
  children: number;

  @IsArray()
  @IsInt({ each: true })
  @ApiProperty({
    description: 'Ages of each child (ignored by Amadeus)',
    example: [5, 8],
    default: [],
  })
  childAges: number[];
}

export class HotelSearchDto {
  @IsString()
  @ApiProperty({ description: 'City or destination name (e.g., Dubai)' })
  destination: string;

  @IsDateString()
  @ApiProperty({ description: 'Check-in date (YYYY-MM-DD)' })
  checkInDate: string;

  @IsDateString()
  @ApiProperty({ description: 'Check-out date (YYYY-MM-DD)' })
  checkOutDate: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RoomDto)
  @ApiProperty({ type: [RoomDto], description: 'Room breakdown for search' })
  rooms: RoomDto[];

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Sort by price, rating, etc.' })
  sortBy?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'Price range format: min-max (e.g., 100-500)',
  })
  priceRange?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'Comma-separated property types (e.g., HOTEL, RESORT)',
  })
  propertyType?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'Comma-separated amenities (e.g., Wi-Fi,Pool)',
  })
  amenities?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'Comma-separated star ratings (e.g., 3,4,5)',
  })
  ratings?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @ApiPropertyOptional({ description: 'Search radius in KM' })
  radius?: number;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'City name (required for Trawex)' })
  city_name?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Country name (required for Trawex)' })
  country_name?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: '3-letter ISO currency code (e.g., USD)',
  })
  requiredCurrency?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Lead guest nationality (2-letter ISO)' })
  nationality?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @ApiPropertyOptional({ description: 'Latitude for geo-location search' })
  latitude?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @ApiPropertyOptional({ description: 'Longitude for geo-location search' })
  longitude?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @ApiProperty({ description: 'Total number of guests' })
  guests: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({
    description: 'Page number for pagination',
    default: 1,
  })
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @ApiPropertyOptional({ description: 'Results per page', default: 10 })
  size?: number = 10;
}
