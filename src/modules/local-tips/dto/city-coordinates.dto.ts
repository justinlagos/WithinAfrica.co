import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CityCoordinatesDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsOptional()
  @IsString()
  country?: string;
}
