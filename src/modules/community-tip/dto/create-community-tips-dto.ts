import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCommunityTipDto {
  @ApiProperty({
    description: 'Content of the community tip',
    example: 'Always carry a power bank when traveling.',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    description: 'Country where the tip is applicable',
    example: 'France',
  })
  @IsString()
  @IsNotEmpty()
  country: string;

  @ApiProperty({
    description: 'Country code for the tip',
    example: 'FR',
  })
  @IsString()
  countryCode?: string;

  @ApiProperty({
    description: 'Title of the community tip',
    example: 'Traveling in France',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Category of the community tip',
    example: 'checklist',
  })
  @IsString()
  @IsNotEmpty()
  category: string; // optional tag: 'checklist', 'language', etc.

  @ApiProperty({
    description: 'Optional tags for categorization',
    example: ['safety', 'transportation'],
    required: false,
  })
  @IsString({ each: true })
  tags?: string[];
}
