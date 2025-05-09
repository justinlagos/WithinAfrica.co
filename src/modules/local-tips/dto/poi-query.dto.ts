// src/modules/local-tips/dto/poi-query.dto.ts
import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class POIQueryDto {
  @Type(() => Number)
  @IsNumber()
  lat: number;

  @Type(() => Number)
  @IsNumber()
  lon: number;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  radius?: number;

  @IsOptional()
  @IsString()
  kinds?: string;

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  limit?: number;
}
