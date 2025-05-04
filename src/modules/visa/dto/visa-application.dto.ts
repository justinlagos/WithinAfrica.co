import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEmail, IsString } from 'class-validator';

export class VisaApplicationDto {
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
  purposeOfVisit: string;
}
