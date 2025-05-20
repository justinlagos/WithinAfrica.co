import { GetFlightDto } from './tr_getFlight.dto';
import { ApiProperty } from '@nestjs/swagger';
import { FlightOfferDto } from './flightOffer.dto';

export class SelectFlightDto {
  @ApiProperty({
    description: 'Original flight search parameters provided by the user.',
    type: () => GetFlightDto,
    example: {
      from: 'LON',
      to: 'LOS',
      departureDate: '2025-06-09',
      returnDate: null,
      adults: 1,
      children: 0,
      infants: 0,
      travelClass: 'ECONOMY',
      nonStop: true,
      currency: 'USD'
    }
  })
  search: GetFlightDto;

    @ApiProperty({
    description: 'The single flight offer selected by the user',
    type: () => FlightOfferDto,
  })
  selectedOffer: FlightOfferDto; 
}
