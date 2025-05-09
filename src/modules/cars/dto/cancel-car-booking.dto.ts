import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CancelCarBookingDto {
  @ApiProperty({
    description: 'Confirmation number of the booking to cancel',
    example: '2904892',
  })
  @IsString()
  confirmNbr: string;
}

