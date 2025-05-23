import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional,IsBoolean} from 'class-validator';

export class ExtraOptionsDto {
  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  priorityBoarding?: boolean;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  premiumInFlightMeal?: boolean;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  extraLegRoom?: boolean;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  wifiAccess?: boolean;
}