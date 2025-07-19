import { NotificationType } from 'src/libs/common';
export declare class CreateNotificationDto {
    title: string;
    message: string;
    type: NotificationType;
    actionUrl?: string;
    metadata?: Record<string, any>;
    userId: string;
}
