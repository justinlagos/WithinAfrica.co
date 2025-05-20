/**
 * DTO for searching available rides.
 */
import { IsEnum, IsString, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { RentalType } from 'src/libs/common/constants/constants'; 
import { ApiProperty } from '@nestjs/swagger';

export class SearchRidesDto {
  @ApiProperty({
    description: 'Type of rental (enum)',
    enum: RentalType,
  })
  @IsEnum(RentalType)
  type: RentalType;

  @ApiProperty({
    description: 'Pickup location identifier or name',
    example: 'Lagos Island',
  })
  @IsString()
  pickupLocation: string;

  @ApiProperty({
    description: 'Drop off location identifier or name',
    example: 'Victoria Island',
  })
  @IsString()
  dropoffLocation: string;

  @ApiProperty({
    description: 'Date of pickup (ISO 8601 date string)',
    example: '2025-06-01',
  })
  @IsDateString()
  pickupDate: string;

  @ApiProperty({
    description: 'Time of pickup (HH:mm)',
    example: '09:00',
  })
  @IsString()
  pickupTime: string;

  @ApiProperty({
    description: 'Date of drop off (ISO 8601 date string)',
    example: '2025-06-05',
  })
  @IsDateString()
  dropoffDate: string;

  @ApiProperty({
    description: 'Time of drop off (HH:mm)',
    example: '17:30',
  })
  @IsString()
  dropoffTime: string;

  @ApiProperty({
    description: 'Whether to include a driver in the booking',
    example: true,
  })
  @IsBoolean()
  includeDriver: boolean;
}