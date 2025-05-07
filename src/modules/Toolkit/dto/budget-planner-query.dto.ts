// dto/budget-planner-query.dto.ts
import { IsEnum, IsNumberString, IsString } from 'class-validator';
import { TravelStyle } from 'src/libs/common/constants';
import { ApiProperty } from '@nestjs/swagger';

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
