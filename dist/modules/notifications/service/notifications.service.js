"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("../../../libs/common");
const util_1 = require("../../../libs/common/helpers/util");
const notifications_repository_1 = require("../repository/notifications.repository");
let NotificationService = NotificationService_1 = class NotificationService {
    constructor() {
        this.logger = new common_1.Logger(NotificationService_1.name);
    }
    async createNotification(createNotificationDto) {
        try {
            const notification = this.notificationRepository.create(createNotificationDto);
            return await this.notificationRepository.save(notification);
        }
        catch (error) {
            this.logger.error('Error creating notification:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getUserNotifications(user, query) {
        try {
            const { page = 1, size = 10 } = query;
            const result = await this.notificationRepository.findPaginated({ page, size, orderBy: 'createdAt', order: 'desc' }, { where: { userId: user.id } });
            const unreadCount = await this.notificationRepository.countUnreadNotifications(user.id);
            return {
                notifications: result.data,
                pagination: result.pagination,
                unreadCount,
            };
        }
        catch (error) {
            this.logger.error('Error fetching user notifications:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async markNotificationAsRead(notificationId, user) {
        try {
            const result = await this.notificationRepository.markAsRead(notificationId, user.id);
            if (!result) {
                throw new Error('Notification not found or already read');
            }
            return { message: 'Notification marked as read' };
        }
        catch (error) {
            this.logger.error('Error marking notification as read:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async markAllNotificationsAsRead(user) {
        try {
            await this.notificationRepository.markAllAsRead(user.id);
            return { message: 'All notifications marked as read' };
        }
        catch (error) {
            this.logger.error('Error marking all notifications as read:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async deleteNotification(notificationId, user) {
        try {
            const result = await this.notificationRepository.deleteNotification(notificationId, user.id);
            if (!result.status) {
                throw new Error('Notification not found');
            }
            return { message: 'Notification deleted successfully' };
        }
        catch (error) {
            this.logger.error('Error deleting notification:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getUnreadCount(user) {
        try {
            const count = await this.notificationRepository.countUnreadNotifications(user.id);
            return { unreadCount: count };
        }
        catch (error) {
            this.logger.error('Error getting unread count:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async createVisaStatusNotification(userId, visaId, status) {
        return this.createNotification({
            title: 'Visa Status Update',
            message: `Your visa application status has been updated to: ${status}`,
            type: common_2.NotificationType.VISA_STATUS_UPDATE,
            userId,
            actionUrl: `/visa/${visaId}`,
            metadata: { visaId, status },
        });
    }
    async createTravelAlertNotification(userId, country, alertMessage) {
        return this.createNotification({
            title: `Travel Alert: ${country}`,
            message: alertMessage,
            type: common_2.NotificationType.TRAVEL_ALERT,
            userId,
            metadata: { country },
        });
    }
    async createPromotionalNotification(userId, title, message, actionUrl) {
        return this.createNotification({
            title,
            message,
            type: common_2.NotificationType.PROMOTIONAL_OFFER,
            userId,
            actionUrl,
        });
    }
    async createTravelTipNotification(userId, tip, country) {
        return this.createNotification({
            title: 'Travel Tip',
            message: tip,
            type: common_2.NotificationType.TRAVEL_TIP,
            userId,
            metadata: { country },
        });
    }
};
exports.NotificationService = NotificationService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", notifications_repository_1.NotificationRepository)
], NotificationService.prototype, "notificationRepository", void 0);
exports.NotificationService = NotificationService = NotificationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], NotificationService);
//# sourceMappingURL=notifications.service.js.map