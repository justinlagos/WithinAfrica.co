// src/modules/local-tips/dto/city-coordinates.dto.ts
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CityCoordinatesDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  country?: string;
}
