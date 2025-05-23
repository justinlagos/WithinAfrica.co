import { ApiProperty , ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsEnum } from 'class-validator';

export enum SeatFilter {
  Available = 'Available',
  Selected = 'Selected',
  Taken = 'Taken',
}


export class SeatSelectionDto {
  @ApiProperty({ enum: SeatFilter })
  @IsEnum(SeatFilter) filter: SeatFilter;

  @ApiPropertyOptional({
    type: [String],
    example: ['12A','12B'],
    description: 'If filter=Selected, these are the chosen seats'
  })
  @IsOptional() @IsArray() selectedSeats?: string[];
}