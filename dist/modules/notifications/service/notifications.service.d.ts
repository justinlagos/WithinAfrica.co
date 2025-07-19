import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { CreateNotificationDto } from '../dto/create-notification.dto';
export declare class NotificationService {
    private logger;
    constructor();
    private readonly notificationRepository;
    createNotification(createNotificationDto: CreateNotificationDto): Promise<import("../entity/notifications.entity").Notification>;
    getUserNotifications(user: User, query: PaginatedQuery): Promise<{
        notifications: import("../entity/notifications.entity").Notification[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
        unreadCount: number;
    }>;
    markNotificationAsRead(notificationId: string, user: User): Promise<{
        message: string;
    }>;
    markAllNotificationsAsRead(user: User): Promise<{
        message: string;
    }>;
    deleteNotification(notificationId: string, user: User): Promise<{
        message: string;
    }>;
    getUnreadCount(user: User): Promise<{
        unreadCount: number;
    }>;
    createVisaStatusNotification(userId: string, visaId: string, status: string): Promise<import("../entity/notifications.entity").Notification>;
    createTravelAlertNotification(userId: string, country: string, alertMessage: string): Promise<import("../entity/notifications.entity").Notification>;
    createPromotionalNotification(userId: string, title: string, message: string, actionUrl?: string): Promise<import("../entity/notifications.entity").Notification>;
    createTravelTipNotification(userId: string, tip: string, country?: string): Promise<import("../entity/notifications.entity").Notification>;
}
