import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsObject } from 'class-validator';

export class SaveCountryDto {
  @ApiProperty({
    description: 'Name of the country',
    example: 'United States',
  })
  @IsString()
  countryName: string;

  @ApiProperty({
    description: 'ISO code of the country',
    example: 'US',
  })
  @IsString()
  countryCode: string;

  @ApiProperty({
    description: 'Region of the country',
    example: 'North America',
  })
  @IsOptional()
  @IsString()
  region?: string;

  @ApiProperty({
    description: 'URL of the country flag',
    example: 'https://example.com/flag.png',
  })
  @IsOptional()
  @IsString()
  flagUrl?: string;

  @ApiProperty({
    description: 'Description of the country',
    example: 'A beautiful country with diverse culture.',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Metadata associated with the country',
    example: { population: 331000000, area: 9833517 },
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}
