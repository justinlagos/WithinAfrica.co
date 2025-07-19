import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { Notification } from '../entity/notifications.entity';
export declare class NotificationRepository extends BaseRepository<Notification> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findUserNotifications(userId: string, page?: number, limit?: number): Promise<Notification[]>;
    countUnreadNotifications(userId: string): Promise<number>;
    markAsRead(notificationId: string, userId: string): Promise<Notification>;
    markAllAsRead(userId: string): Promise<import("typeorm").UpdateResult>;
    deleteNotification(notificationId: string, userId: string): Promise<{
        status: boolean;
    }>;
}
