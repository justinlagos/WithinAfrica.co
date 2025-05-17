import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumberString, IsString } from 'class-validator';
import { TravelStyle } from 'src/libs/common/constants/constants';

export class BudgetPlannerQueryDto {
  @ApiProperty()
  @IsString()
  country: string; // ISO country code like "NG", "GH"

  @ApiProperty()
  @IsNumberString()
  days: string;

  @ApiProperty()
  @IsNumberString()
  people: string;

  @ApiProperty()
  @IsEnum(TravelStyle)
  style: TravelStyle;
}
