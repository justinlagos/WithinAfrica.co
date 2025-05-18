import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class SaveCountryDto {
  @ApiProperty({
    description: 'Name of the country',
    example: 'United States',
  })
  @IsString()
  @IsOptional()
  countryName: string;

  @ApiProperty({
    description: 'ISO code of the country',
    example: 'US',
  })
  @IsString()
  countryCode: string;
}
