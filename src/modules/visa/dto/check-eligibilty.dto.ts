import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { VisaPurpose } from 'src/libs/common';

export class CheckEligibilityDto {
  @ApiProperty({
    description: 'The nationality of the applicant shortcode',
    example: 'NGA',
  })
  @IsNotEmpty()
  @IsString()
  nationality: string;

  @ApiProperty({
    description: 'The destination country for the visa',
    example: 'USA',
  })
  @IsNotEmpty()
  @IsString()
  destination: string;

  @ApiProperty({
    description: 'The purpose of the visit',
    example: 'TOURISM',
  })
  @IsNotEmpty()
  @IsEnum(VisaPurpose)
  purpose: string;

  @ApiProperty({
    description: 'The origin country if different from nationality (optional)',
    example: 'NGA',
    required: false,
  })
  @IsOptional()
  @IsString()
  origin?: string;

  @ApiProperty({
    description: 'The currency for fees (optional)',
    example: 'USD',
    required: false,
  })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiProperty({
    description: 'The locale for localized responses (optional)',
    example: 'en-US',
    required: false,
  })
  @IsOptional()
  @IsString()
  locale?: string;
}
