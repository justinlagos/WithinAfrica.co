import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { CreateNotificationDto } from '../dto/create-notification.dto';
import { NotificationService } from '../service/notifications.service';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';

@Controller({
  path: 'notifications',
  version: '1',
})
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @UseGuards(AuthGuard)
  @Get('')
  async getUserNotifications(
    @CurrentUser() user: User,
    @Query() query: PaginatedQuery,
  ) {
    const data = await this.notificationService.getUserNotifications(
      user,
      query,
    );
    return PaginatedResponse.successResponse(
      data.notifications,
      data.pagination,
      'Notifications retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Get('unread-count')
  async getUnreadCount(@CurrentUser() user: User) {
    const data = await this.notificationService.getUnreadCount(user);
    return BaseResponse.successResponse(
      data,
      'Unread count retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Patch(':id/read')
  async markAsRead(@Param('id') id: string, @CurrentUser() user: User) {
    const data = await this.notificationService.markNotificationAsRead(
      id,
      user,
    );
    return BaseResponse.successResponse(data, 'Notification marked as read');
  }

  @UseGuards(AuthGuard)
  @Patch('mark-all-read')
  async markAllAsRead(@CurrentUser() user: User) {
    const data =
      await this.notificationService.markAllNotificationsAsRead(user);
    return BaseResponse.successResponse(
      data,
      'All notifications marked as read',
    );
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async deleteNotification(@Param('id') id: string, @CurrentUser() user: User) {
    const data = await this.notificationService.deleteNotification(id, user);
    return BaseResponse.successResponse(
      data,
      'Notification deleted successfully',
    );
  }

  // Admin endpoint for creating notifications (you might want to add admin guard)
  @Post('')
  async createNotification(
    @Body() createNotificationDto: CreateNotificationDto,
  ) {
    const data = await this.notificationService.createNotification(
      createNotificationDto,
    );
    return BaseResponse.successResponse(
      data,
      'Notification created successfully',
    );
  }
}
