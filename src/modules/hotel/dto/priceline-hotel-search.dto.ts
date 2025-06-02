import { IsString, IsDateString, IsOptional, IsNumber, IsBoolean } from 'class-validator';
import { HotelSearchDto } from './hotel-search.dto';
export class PricelineHotelSearchDto {
  @IsString()
  pickup_airport_code: string; 

  @IsDateString()
  pickup_date: string;

  @IsDateString()
  dropoff_date: string;

  @IsOptional()
  @IsString()
  pickup_time?: string;

  @IsOptional()
  @IsString()
  dropoff_time?: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsNumber()
  driver_age?: number;

  @IsOptional()
  @IsBoolean()
  campaign_only?: boolean;

  @IsOptional()
  @IsString()
  client_ip?: string;

  @IsOptional()
  @IsString()
  client_user_agent?: string;

  @IsOptional()
  @IsString()
  sid?: string;

  @IsOptional()
  @IsString()
  sort?: 'PRICE_ASC' | 'PRICE_DESC' | 'PARTNER_ASC' | 'PARTNER_DESC';
}
