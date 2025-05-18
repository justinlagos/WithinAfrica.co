import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional, IsObject } from 'class-validator';
import { NotificationType } from 'src/libs/common';

export class CreateNotificationDto {
  @ApiProperty({
    description: 'Title of the notification',
    example: 'New Message',
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Message of the notification',
    example: 'You have a new message from John Doe',
  })
  @IsString()
  message: string;

  @ApiProperty({
    description: 'Type of the notification',
    enum: NotificationType,
    example: NotificationType.FLIGHT_UPDATE,
  })
  @IsEnum(NotificationType)
  type: NotificationType;

  @ApiProperty({
    description: 'Status of the notification',
    enum: ['UNREAD', 'READ'],
    default: 'UNREAD',
  })
  @IsOptional()
  @IsString()
  actionUrl?: string;

  @ApiProperty({
    description: 'Metadata associated with the notification',
    example: { flightId: '12345' },
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @ApiProperty({
    description: 'User ID associated with the notification',
    example: 'user-12345',
  })
  @IsString()
  userId: string;
}
