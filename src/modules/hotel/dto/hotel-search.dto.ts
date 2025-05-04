// src/hotels/dto/hotel-search.dto.ts

import { IsString, IsDateString, IsNumber, Min, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
export class HotelSearchDto {
  @IsString()
  destination: string;

  @IsDateString()
  checkInDate: string;

  @IsDateString()
  checkOutDate: string;

  @IsNumber()
  @Min(1)
  @Type(() => Number)
  guests: number;

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsOptional()
  @IsString()
  priceRange?: string;

  @IsOptional()
  @IsString()
  propertyType?: string;

  @IsOptional()
  @IsString()
  amenities?: string;

  @IsOptional()
  @IsString()
  ratings?: string;
}
export class HotelBookingDto {
    hotelId: string;
    name: string;
    city: string;
    country: string;
    latitude?: number;
    longitude?: number;
    price: number;
    currency: string;
    checkInDate: string;
    checkOutDate: string;
    guests: number;
    userId: string; // assuming user is authenticated
  }
  
// src/hotels/hotel-search.dto.ts/hotel.interfaces.ts

export interface HotelSearchResult {
    id: string;
    name: string;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    price: number;
    currency: string;
    rating?: number;
    amenities: string[];
    description?: string;
    image?: string;
  }
  