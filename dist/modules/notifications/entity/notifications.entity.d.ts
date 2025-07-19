import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { NotificationStatus, NotificationType } from 'src/libs/common';
import { User } from 'src/modules/auth/entity/user.entity';
export declare class Notification extends BaseEntity {
    title: string;
    message: string;
    type: NotificationType;
    status: NotificationStatus;
    isRead: boolean;
    actionUrl: string;
    metadata: Record<string, any>;
    readAt: Date;
    user: User;
    userId: string;
}
