import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateBlogDto {
  @ApiProperty({ example: 'The Wonders of Wildlife in Africa' })
  @IsString()
  topic: string;

  @ApiProperty({ example: '2025-05-26' })
  @IsDateString()
  date: string;

  @ApiProperty({ example: 5, description: 'Approximate read time in minutes' })
  @IsNumber()
  @Min(1)
  readTimeMinutes: number;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  author: string;

  @ApiProperty({ example: 'Traveler and Wildlife Expert' })
  @IsString()
  authorDetail: string;

  @ApiProperty({
    example: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
  })
  @IsString()
  content: string;

  @IsString()
  category: string;

  @IsString()
  image: string;

  @IsString()
  authorImage: string;

  @IsBoolean()
  @IsOptional()
  feature?: boolean;

  @IsString()
  @IsOptional()
  excerpt?: string;
}
