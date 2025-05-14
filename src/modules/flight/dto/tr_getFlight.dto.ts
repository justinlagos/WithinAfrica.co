import { IsString, IsDateString, IsOptional, IsInt, Min, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';



  export enum JourneyType {
  ONE_WAY = 'OneWay',
  ROUND_TRIP = 'RoundTrip',
  MULTI_CITY = 'MultiCity',
}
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

  @IsEnum(JourneyType)
  journeyType: JourneyType;

}
