import { IsString, IsOptional, IsEmail } from 'class-validator';

export class PricelineHotelBookingDto {
  @IsString()
  ppn_bundle: string;

  @IsEmail()
  cust_email: string;

  @IsString()
  cust_phone: string;

  @IsString()
  driver_first_name: string;

  @IsString()
  driver_last_name: string;

  @IsOptional()
  @IsString()
  sid?: string;

  @IsOptional()
  @IsString()
  client_ip?: string;

  @IsOptional()
  @IsString()
  client_user_agent?: string;
}
