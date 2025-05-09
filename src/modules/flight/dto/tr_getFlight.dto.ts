import { IsString, IsDateString, IsOptional, IsInt, Min } from 'class-validator';

export class GetFlightDto {
  @IsString()
  from: string;

  @IsString()
  to: string;

  @IsDateString()
  departureDate: string;

  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  adults?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  children?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  infants?: number;

  @IsOptional()
  @IsString()
  cabin?: string; 

  @IsString()
  travelClass?: string; 
}
