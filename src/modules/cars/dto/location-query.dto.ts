import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class LocationQueryDto {
  @ApiProperty()
  @IsString()
  keyword: string;
}
