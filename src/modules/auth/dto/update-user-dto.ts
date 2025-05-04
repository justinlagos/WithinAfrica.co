import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateUserDto {
  @ApiProperty({ example: 'Jane Doe' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'jane.doe@example.com' })
  @IsString()
  email: string;

  @ApiProperty({ example: 'Ghanaian' })
  @IsString()
  nationality: string;

  @ApiProperty({
    example: ['Food', 'Beaches', 'Hiking'],
    isArray: true,
    type: String,
  })
  @IsString({ each: true })
  travelInterests: string[];

  @ApiProperty({ example: 'https://example.com/images/profile.jpg' })
  @IsString()
  profilePicture: string;
}
