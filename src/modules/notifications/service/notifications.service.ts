import { Inject, Injectable, Logger } from '@nestjs/common';
import { NotificationType } from 'src/libs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { CreateNotificationDto } from '../dto/create-notification.dto';
import { NotificationRepository } from '../repository/notifications.repository';

@Injectable()
export class NotificationService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(NotificationService.name);
  }

  @Inject()
  private readonly notificationRepository: NotificationRepository;

  async createNotification(createNotificationDto: CreateNotificationDto) {
    try {
      const notification = this.notificationRepository.create(
        createNotificationDto,
      );
      return await this.notificationRepository.save(notification);
    } catch (error) {
      this.logger.error('Error creating notification:', error);
      handleErrorCatch(error);
    }
  }

  async getUserNotifications(user: User, query: PaginatedQuery) {
    try {
      const { page = 1, size = 10 } = query;

      const result = await this.notificationRepository.findPaginated(
        { page, size, orderBy: 'createdAt', order: 'desc' },
        { where: { userId: user.id } },
      );

      const unreadCount =
        await this.notificationRepository.countUnreadNotifications(user.id);

      return {
        notifications: result.data,
        pagination: result.pagination,
        unreadCount,
      };
    } catch (error) {
      this.logger.error('Error fetching user notifications:', error);
      handleErrorCatch(error);
    }
  }

  async markNotificationAsRead(notificationId: string, user: User) {
    try {
      const result = await this.notificationRepository.markAsRead(
        notificationId,
        user.id,
      );

      if (!result) {
        throw new Error('Notification not found or already read');
      }

      return { message: 'Notification marked as read' };
    } catch (error) {
      this.logger.error('Error marking notification as read:', error);
      handleErrorCatch(error);
    }
  }

  async markAllNotificationsAsRead(user: User) {
    try {
      await this.notificationRepository.markAllAsRead(user.id);
      return { message: 'All notifications marked as read' };
    } catch (error) {
      this.logger.error('Error marking all notifications as read:', error);
      handleErrorCatch(error);
    }
  }

  async deleteNotification(notificationId: string, user: User) {
    try {
      const result = await this.notificationRepository.deleteNotification(
        notificationId,
        user.id,
      );

      if (!result.status) {
        throw new Error('Notification not found');
      }

      return { message: 'Notification deleted successfully' };
    } catch (error) {
      this.logger.error('Error deleting notification:', error);
      handleErrorCatch(error);
    }
  }

  async getUnreadCount(user: User) {
    try {
      const count = await this.notificationRepository.countUnreadNotifications(
        user.id,
      );
      return { unreadCount: count };
    } catch (error) {
      this.logger.error('Error getting unread count:', error);
      handleErrorCatch(error);
    }
  }

  // Helper methods for creating specific notification types
  async createVisaStatusNotification(
    userId: string,
    visaId: string,
    status: string,
  ) {
    return this.createNotification({
      title: 'Visa Status Update',
      message: `Your visa application status has been updated to: ${status}`,
      type: NotificationType.VISA_STATUS_UPDATE,
      userId,
      actionUrl: `/visa/${visaId}`,
      metadata: { visaId, status },
    });
  }

  async createTravelAlertNotification(
    userId: string,
    country: string,
    alertMessage: string,
  ) {
    return this.createNotification({
      title: `Travel Alert: ${country}`,
      message: alertMessage,
      type: NotificationType.TRAVEL_ALERT,
      userId,
      metadata: { country },
    });
  }

  async createPromotionalNotification(
    userId: string,
    title: string,
    message: string,
    actionUrl?: string,
  ) {
    return this.createNotification({
      title,
      message,
      type: NotificationType.PROMOTIONAL_OFFER,
      userId,
      actionUrl,
    });
  }

  async createTravelTipNotification(
    userId: string,
    tip: string,
    country?: string,
  ) {
    return this.createNotification({
      title: 'Travel Tip',
      message: tip,
      type: NotificationType.TRAVEL_TIP,
      userId,
      metadata: { country },
    });
  }
}
