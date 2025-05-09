// cars/dto/location-query.dto.ts
import { IsString } from 'class-validator';

export class LocationQueryDto {
  @IsString()
  keyword: string;
}
