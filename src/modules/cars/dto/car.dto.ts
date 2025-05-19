import { IsEnum, IsString, IsDateString, IsBoolean, IsOptional } from 'class-validator';
import { RentalType } from 'src/libs/common/constants/constants'; 
import { LocationEntity } from '../entity/location.entity';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';


export class SearchLocationsDto {
  @ApiProperty({
    description: 'The 2  or 3 letter ISO country code to filter locations',
    example: 'NG',
  })
  @IsString()
  country: string;

  @ApiPropertyOptional({
    description: 'An optional free text search term to narrow results',
    example: 'Lagos Island',
  })
  @IsString()
  @IsOptional()
  searchTerm?: string;
}

/**
 * DTO for searching available rides.
 */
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

/**
 * DTO for selecting a specific ride (after searching).
 */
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

/**
 * DTO for providing user details when booking a ride.
 */
export class BookRideDto {
  @ApiProperty({
    description: 'First name of the person booking',
    example: 'Jane',
  })
  @IsString()
  firstName: string;

  @ApiProperty({
    description: 'Last name of the person booking',
    example: 'Doe',
  })
  @IsString()
  lastName: string;

  @ApiProperty({
    description: 'Title (e.g. Mr, Mrs, Miss)',
    example: 'Mr',
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Email address of the person booking',
    example: 'jane.doe@example.com',
  })
  @IsString()
  email: string;

  @ApiProperty({
    description: 'Phone number of the person booking',
    example: '+2348012345678',
  })
  @IsString()
  phoneNumber: string;

  @ApiProperty({
    description: 'Date of birth (ISO 8601 date string)',
    example: '1985-04-12',
  })
  @IsDateString()
  dateOfBirth: string;
}

  // Response DTOs
export interface AvailableRide {
  id: string;
  rideClass: string;
  carName: string;
  totalSeats: number;
  carType: string;
  bagsAccommodation: number;
  hasAirConditioning: boolean;
  price: number;
}

export interface LocationSearchResult {
  id: string;
  name: string;
  type: 'town' | 'street' | 'hotel';
  country: string;
  address?: string;
}

export interface BookingDetails {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  type: RentalType;
  pickupLocation: LocationEntity;
  dropoffLocation: LocationEntity;
  pickupDate: Date;
  pickupTime: string;
  dropoffDate: Date;
  dropoffTime: string;
  includeDriver: boolean;
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  title: string;
  phoneNumber: string;
  dateOfBirth: Date;
  rideClass: string;
  carName: string;
  totalSeats: number;
  carType: string;
  bagsAccommodation: number;
  hasAirConditioning: boolean;
  price: number;
  status: string;

}