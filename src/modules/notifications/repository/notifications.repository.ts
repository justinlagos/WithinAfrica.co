import { InjectEntityManager } from '@nestjs/typeorm';
import { NotificationStatus } from 'src/libs/common';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { Notification } from '../entity/notifications.entity';

export class NotificationRepository extends BaseRepository<Notification> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(Notification));
  }

  async findUserNotifications(
    userId: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<Notification[]> {
    return this.findPaginated(
      { page, size: limit, orderBy: 'createdAt', order: 'desc' },
      { where: { userId } },
    ).then((result) => result.data);
  }

  async countUnreadNotifications(userId: string): Promise<number> {
    return this.count({
      where: {
        userId,
        status: NotificationStatus.UNREAD,
      },
    });
  }

  async markAsRead(notificationId: string, userId: string) {
    return await this.findOneAndUpdate(
      { id: notificationId, userId },
      {
        status: NotificationStatus.READ,
        isRead: true,
        readAt: new Date(),
      },
    );
  }

  async markAllAsRead(userId: string) {
    return this.updateAll(
      { userId, status: NotificationStatus.UNREAD },
      {
        status: NotificationStatus.READ,
        isRead: true,
        readAt: new Date(),
      },
    );
  }

  async deleteNotification(notificationId: string, userId: string) {
    return this.delete({ id: notificationId, userId });
  }
}
