import { ApiProperty , ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsString, ValidateNested , IsOptional, IsEnum , IsObject ,IsBoolean} from 'class-validator';


export enum BaggageOption {
  Standard = 'Standard Bag',
  Checked23 = 'Checked Baggage 23kg',
  Checked32 = 'Checked Baggage 32kg',
}

export enum MealOption {
  Standard = 'Standard Meal',
  Premium = 'Premium Meal',
}

export enum SeatFilter {
  Available = 'Available',
  Selected = 'Selected',
  Taken = 'Taken',
}








