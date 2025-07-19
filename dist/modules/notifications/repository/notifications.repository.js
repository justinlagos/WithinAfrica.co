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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationRepository = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const common_1 = require("../../../libs/common");
const base_repository_1 = require("../../../libs/core/base/base.repository");
const typeorm_2 = require("typeorm");
const notifications_entity_1 = require("../entity/notifications.entity");
let NotificationRepository = class NotificationRepository extends base_repository_1.BaseRepository {
    constructor(entityManager) {
        super(entityManager.getRepository(notifications_entity_1.Notification));
        this.entityManager = entityManager;
    }
    async findUserNotifications(userId, page = 1, limit = 10) {
        return this.findPaginated({ page, size: limit, orderBy: 'createdAt', order: 'desc' }, { where: { userId } }).then((result) => result.data);
    }
    async countUnreadNotifications(userId) {
        return this.count({
            where: {
                userId,
                status: common_1.NotificationStatus.UNREAD,
            },
        });
    }
    async markAsRead(notificationId, userId) {
        return await this.findOneAndUpdate({ id: notificationId, userId }, {
            status: common_1.NotificationStatus.READ,
            isRead: true,
            readAt: new Date(),
        });
    }
    async markAllAsRead(userId) {
        return this.updateAll({ userId, status: common_1.NotificationStatus.UNREAD }, {
            status: common_1.NotificationStatus.READ,
            isRead: true,
            readAt: new Date(),
        });
    }
    async deleteNotification(notificationId, userId) {
        return this.delete({ id: notificationId, userId });
    }
};
exports.NotificationRepository = NotificationRepository;
exports.NotificationRepository = NotificationRepository = __decorate([
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], NotificationRepository);
//# sourceMappingURL=notifications.repository.js.map