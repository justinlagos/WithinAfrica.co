import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({ example: 'Jane Doe' })
  @IsString()
  @IsOptional()
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  @IsString()
  @IsOptional()
  lastName: string;

  @ApiProperty({ example: 'Ghanaian' })
  @IsOptional()
  @IsString()
  nationality: string;

  @ApiProperty({
    example: ['Food', 'Beaches', 'Hiking'],
    isArray: true,
    type: String,
  })
  @IsString({ each: true })
  @IsOptional()
  travelInterests: string[];

  @ApiProperty({ example: 'https://example.com/images/profile.jpg' })
  @IsString()
  @IsOptional()
  profilePicture: string;
}
