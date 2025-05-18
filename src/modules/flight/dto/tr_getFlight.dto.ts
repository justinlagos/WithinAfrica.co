import { IsString, IsDateString, IsOptional, IsInt, Min, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';



  export enum JourneyType {
  ONE_WAY = 'OneWay',
  ROUND_TRIP = 'RoundTrip',
  MULTI_CITY = 'MultiCity',
}
export class GetFlightDto {
  @ApiProperty({example: 'LOS',required: true,})
  @IsString()
  from: string;

  @ApiProperty({example: 'ABV',required: true,})
  @IsString()
  to: string;

  @ApiProperty({example: '2025-10-10',required: true})
  @IsDateString()
  departureDate: string;

  @ApiProperty({example: '2025-10-10os',required: false,})
  @IsOptional()
  @IsDateString()
  returnDate?: string;

  @ApiProperty({example: '1',required: true,})
  @IsOptional()
  @IsInt()
  @Min(1)
  adults?: number;
  
  @ApiProperty({example: '0',required: false,})
  @IsOptional()
  @IsInt()
  @Min(0)
  children?: number;

  @ApiProperty({example: '0',required: false,})
  @IsOptional()
  @IsInt()
  @Min(0)
  infants?: number;

  @ApiProperty({required: false,})
  @IsOptional()
  @IsString()
  cabin?: string;

  @ApiProperty({example: 'Economy',required: true,})
  @IsString()
  travelClass?: string; 

  @ApiProperty({example: 'OneWay',required: true,})
  @IsEnum(JourneyType)
  journeyType: JourneyType;

}
