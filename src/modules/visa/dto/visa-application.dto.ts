import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEmail, IsOptional, IsString } from 'class-validator';
import { VisaPurpose } from 'src/libs/common';

export class VisaApplicationDto {
  @ApiProperty({ example: '1234567890' })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiProperty({ example: 'NG' })
  @IsString()
  passportCountry: string;

  @ApiProperty({ example: 'KE' })
  @IsString()
  destinationCountry: string;

  @ApiProperty({ example: 'John' })
  @IsString()
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  @IsString()
  lastName: string;

  @ApiProperty({ example: 'A1234567' })
  @IsString()
  passportNumber: string;

  @ApiProperty({ example: 'Nigerian' })
  @IsString()
  nationality: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '2025-07-01' })
  @IsDateString()
  arrivalDate: Date;

  @ApiProperty({ example: '2025-07-15' })
  @IsDateString()
  departureDate: Date;

  @ApiProperty({ example: 'Serena Hotel, Nairobi' })
  @IsString()
  accommodationDetails: string;

  @ApiProperty({ example: 'Tourism' })
  @IsString()
  purposeOfVisit: VisaPurpose;

  @IsOptional()
  passportPhotoFile?: any;

  @IsOptional()
  passportCopyFile?: any;

  @IsOptional()
  additionalDocumentFiles?: any[];
}
