import { ApiProperty } from '@nestjs/swagger';

export class CarHistoryResponseDto {
  @ApiProperty({
    example: 'CAR-1723456789',
    description: 'Booking reference number',
  })
  bookingReference: string;

  @ApiProperty({
    example: 'booked',
    description: 'Booking status (booked, cancelled)',
  })
  status: string;

  @ApiProperty({ example: 'Amadeus', description: 'Provider name' })
  provider: string;

  @ApiProperty({
    example: '2025-08-15T14:00:00.000Z',
    description: 'Pickup datetime',
  })
  pickupDateTime: Date;

  @ApiProperty({
    example: '2025-08-16T12:00:00.000Z',
    description: 'Dropoff datetime',
  })
  dropoffDateTime: Date;

  @ApiProperty({ example: 22, description: 'Rental duration in hours' })
  durationInHours: number;

  @ApiProperty({
    example: '2025-08-14T18:00:00.000Z',
    required: false,
    description: 'Time of cancellation, if cancelled',
  })
  cancelledAt?: Date;
}
