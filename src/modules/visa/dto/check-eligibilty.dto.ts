import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CheckEligibilityDto {
  @ApiProperty({
    description: 'The nationality of the applicant',
    example: 'Kenyan',
  })
  @IsNotEmpty()
  @IsString()
  nationality: string;

  @ApiProperty({
    description: 'The destination country for the visa',
    example: 'United States',
  })
  @IsNotEmpty()
  @IsString()
  destination: string;

  @ApiProperty({
    description: 'The purpose of the visit',
    example: 'Tourism',
  })
  @IsNotEmpty()
  @IsString()
  purpose: string;
}
