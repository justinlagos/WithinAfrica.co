import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class SeatMapRequestDto {
  @ApiProperty({ example: 'R1234ABC', description: 'Amadeus flightOrder ID' })
  @IsString()
  flightOrderId: string;
}