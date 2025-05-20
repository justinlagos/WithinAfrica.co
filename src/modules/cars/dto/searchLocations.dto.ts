import { IsString, IsOptional } from 'class-validator';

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