import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class SignUpDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'P@ssword123' })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiPropertyOptional({ example: 'Kenyan' })
  @IsString()
  @IsOptional()
  nationality: string;

  @ApiPropertyOptional({ example: ['Nature', 'Culture'] })
  @IsOptional()
  travelInterests: string[];

  @ApiPropertyOptional({ example: 'ADMIN123TOKEN' })
  @IsString()
  @IsOptional()
  adminToken: string;
}
