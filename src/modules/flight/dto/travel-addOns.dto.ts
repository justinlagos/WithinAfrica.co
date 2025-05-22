import { ApiProperty , ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';


export enum BaggageOption {
  Standard = 'Standard Bag',
  Checked23 = 'Checked Baggage 23kg',
  Checked32 = 'Checked Baggage 32kg',
}

export enum MealOption {
  Standard = 'Standard Meal',
  Premium = 'Premium Meal',
}


export class TravelAddOnsDto {
  @ApiProperty({ enum: BaggageOption })
  @IsEnum(BaggageOption) baggageOption: BaggageOption;

  @ApiProperty({ enum: MealOption })
  @IsEnum(MealOption) mealPreference: MealOption;
}
