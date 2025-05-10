import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsDateString,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';

export class GetFlightDto {
  @ApiProperty()
  @IsString()
  from: string;

  @ApiProperty()
  @IsString()
  to: string;

  @ApiProperty()
  @IsDateString()
  departureDate: string;

  @ApiProperty()
  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @ApiProperty()
  @IsOptional()
  @IsInt()
  @Min(1)
  adults?: number;

  @ApiProperty()
  @IsOptional()
  @IsInt()
  @Min(0)
  children?: number;

  @ApiProperty()
  @IsOptional()
  @IsInt()
  @Min(0)
  infants?: number;

  @ApiProperty()
  @IsOptional()
  @IsString()
  cabin?: string;

  @ApiProperty()
  @IsString()
  travelClass?: string;
}
