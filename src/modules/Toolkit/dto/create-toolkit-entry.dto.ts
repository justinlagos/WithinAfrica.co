// dto/create-toolkit-entry.dto.ts
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ToolkitCategory } from 'src/libs/common';
import { ApiProperty } from '@nestjs/swagger';

export class CreateToolkitEntryDto {
  @ApiProperty({ example: 'NG' })
  @IsEnum(ToolkitCategory)
  category: ToolkitCategory;

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsString()
  content: string;

  @ApiProperty()
  @IsOptional()

  @ApiProperty()
  @IsString()
  countryCode?: string;

  @ApiProperty()
  @IsOptional()
  isGlobal?: boolean;
}
