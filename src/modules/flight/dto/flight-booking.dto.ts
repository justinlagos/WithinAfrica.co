import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsString, ValidateNested , IsOptional , IsObject } from 'class-validator';
import { PassengerDto } from './passenger.dto';
import { TravelAddOnsDto } from './travel-addOns.dto';
import { SeatSelectionDto } from './seat-selection.dto';
import { ExtraOptionsDto } from './extra-options.dto';

export class FlightBookingDto {
  @ApiProperty({example: '96de4e54-7cc5-4e3e-87d2-7f52c4f319ef',required: false,})
  @IsString() 
  @IsOptional()
  searchSessionId : string;

  @ApiProperty({example: '3',required: false,})
  @IsString() 
  @IsOptional()
  offerId : string;


  @ApiProperty({required: true,})
  @IsArray() 
  @ValidateNested({ each: true }) @Type(() => PassengerDto)
  passengerDetails: PassengerDto[];
  
    
  @ApiProperty({ type: TravelAddOnsDto })
  @IsObject() @ValidateNested() @Type(() => TravelAddOnsDto)
  travelAddOns: TravelAddOnsDto;


  @ApiProperty({ type: SeatSelectionDto })
  @ValidateNested() @Type(() => SeatSelectionDto)
  seatSelection: SeatSelectionDto;

  @ApiProperty({ type: ExtraOptionsDto })
  @ValidateNested() @Type(() => ExtraOptionsDto)
  extraOptions: ExtraOptionsDto;


}
