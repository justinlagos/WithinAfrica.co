import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateNotificationPreferencesDto {
  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    description: 'Enable or disable email notifications',
    default: true,
  })
  emailNotificationsEnabled?: boolean;

  @ApiProperty({
    description: 'Enable or disable travel alerts',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  travelAlertsEnabled?: boolean;

  @ApiProperty({
    description: 'Enable or disable visa status updates',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  visaStatusUpdatesEnabled?: boolean;

  @ApiProperty({
    description: 'Enable or disable travel tips and recommendations',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  travelTipsRecommendationsEnabled?: boolean;

  @ApiProperty({
    description: 'Enable or disable promotional offers',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  promotionalOffersEnabled?: boolean;

  @ApiProperty({
    description: 'Enable or disable newsletter subscriptions',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  newsletterEnabled?: boolean;
}
