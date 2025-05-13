import { IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class FoodQueryDto {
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

  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  limit?: number;
}
