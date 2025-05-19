/**
 * DTO for selecting a specific ride (after searching).
 */
import { IsEnum, IsString, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { RentalType } from 'src/libs/common/constants/constants'; 
import { ApiProperty } from '@nestjs/swagger';

export class SelectRideDto {
  @ApiProperty({
    description: 'Type of rental (enum)',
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

  // Car details
  @ApiProperty({
    description: 'Class/category of the ride (e.g. Economy, Luxury)',
    example: 'Economy',
  })
  @IsString()
  rideClass: string;

  @ApiProperty({
    description: 'Manufacturer and model of the car',
    example: 'Toyota Camry',
  })
  @IsString()
  carName: string;

  @ApiProperty({
    description: 'Type of car body (e.g. Sedan, SUV)',
    example: 'Sedan',
  })
  @IsString()
  carType: string;

  @ApiProperty({
    description: 'Number of seats in the car',
    example: 5,
  })
  @IsOptional()
  @IsString()
  totalSeats: number;

  @ApiProperty({
    description: 'Number of bags the car can accommodate',
    example: 3,
  })
  @IsOptional()
  @IsString()
  bagsAccommodation: number;

  @ApiProperty({
    description: 'Whether the car has air conditioning',
    example: true,
  })
  @IsBoolean()
  hasAirConditioning: boolean;

  @ApiProperty({
    description: 'Rental price for the selected ride',
    example: 120.50,
  })
  @IsOptional()
  @IsString()
  price: number;
}