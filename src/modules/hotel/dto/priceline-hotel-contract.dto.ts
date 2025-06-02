import { IsString, IsOptional } from 'class-validator';

export class PricelineHotelContractDto {
  @IsString()
  ppn_bundle: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsString()
  client_ip?: string;

  @IsOptional()
  @IsString()
  client_user_agent?: string;

  @IsOptional()
  @IsString()
  sid?: string;
}
