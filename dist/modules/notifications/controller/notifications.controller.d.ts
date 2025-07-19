import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { CreateNotificationDto } from '../dto/create-notification.dto';
import { NotificationService } from '../service/notifications.service';
export declare class NotificationController {
    private readonly notificationService;
    constructor(notificationService: NotificationService);
    getUserNotifications(user: User, query: PaginatedQuery): Promise<PaginatedResponse<import("../entity/notifications.entity").Notification[]>>;
    getUnreadCount(user: User): Promise<BaseResponse<{
        unreadCount: number;
    }>>;
    markAsRead(id: string, user: User): Promise<BaseResponse<{
        message: string;
    }>>;
    markAllAsRead(user: User): Promise<BaseResponse<{
        message: string;
    }>>;
    deleteNotification(id: string, user: User): Promise<BaseResponse<{
        message: string;
    }>>;
    createNotification(createNotificationDto: CreateNotificationDto): Promise<BaseResponse<import("../entity/notifications.entity").Notification>>;
}
