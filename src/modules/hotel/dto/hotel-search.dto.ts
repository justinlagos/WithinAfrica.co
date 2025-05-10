import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class HotelSearchDto {
  @IsString()
  @ApiProperty()
  destination: string;

  @IsDateString()
  @ApiProperty()
  checkInDate: string;

  @IsDateString()
  @ApiProperty()
  checkOutDate: string;

  @IsNumber()
  @Min(1)
  @Type(() => Number)
  @ApiProperty()
  guests: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  priceRange?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  propertyType?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  amenities?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ratings?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  radius?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiProperty({ required: false })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  size?: number = 10;
}
