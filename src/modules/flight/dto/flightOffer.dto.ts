import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class FlightOfferDto {
  @ApiProperty({ example: 'dd538660-bb45-41e1-ad7d-12ac130fddbe' })
  sessionId: string;

  @ApiProperty({ example: '1' })
  @IsString()
  offerId : string

  @ApiProperty({ example: 'TOWLGW' })
  fareSourceCode: string;

  @ApiProperty({ example: 'P47579' })
  flightNumber: string;

  @ApiProperty({ example: 'P4' })
  airlineCode: string;

  @ApiProperty({ example: 'AIR PEACE LIMITED' })
  airlineName: string;

  @ApiProperty({ example: 'LGW' })
  flightOrigin: string;

  @ApiProperty({ example: 'LOS' })
  flightDestination: string;

  @ApiProperty({ example: 'LON, GB' })
  originName: string;

  @ApiProperty({ example: 'LOS, NG' })
  destinationName: string;

  @ApiProperty({ example: '2025-06-09T11:10:00' })
  departureTime: string;

  @ApiProperty({ example: '2025-06-09T17:50:00' })
  arrivalTime: string;

  @ApiProperty({ example: 'PT6H40M' })
  duration: string;

  @ApiProperty({ example: 755.90 })
  price: number;

  @ApiProperty({ example: 'USD' })
  currency: string;

  @ApiProperty({ example: 9 })
  availableSeats: number;

  @ApiProperty({ example: 0 })
  numberOfStops: number;

  @ApiProperty({ example: 'ECONOMY' })
  cabinClass: string;

  @ApiProperty({ example: '2025-05-20' })
  lastTicketingDate: string;

  @ApiProperty({ example: '2025-05-20' })
  lastTicketingDateTime: string;
}
