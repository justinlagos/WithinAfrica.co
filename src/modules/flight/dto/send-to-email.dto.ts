import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class SendToEmailDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  bookingId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @IsEmail()
  email: string;
}
