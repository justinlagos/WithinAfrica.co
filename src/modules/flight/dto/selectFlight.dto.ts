import { GetFlightDto } from './tr_getFlight.dto';
import { ApiProperty } from '@nestjs/swagger';
import { FlightOfferDto } from './flightOffer.dto';
import { IsString } from 'class-validator';

export class SelectFlightDto {
  @ApiProperty({ example: '0d033842-d87a-4e14-92cc-544f4348cc4f' })
  @ IsString()
  sessionId: string;

  @ApiProperty({ example: '1' })
  @ IsString()
  offerId: string;
}
