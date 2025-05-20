/**
 * DTO for providing user details when booking a ride.
 */
import { IsString, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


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