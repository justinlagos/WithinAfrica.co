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
exports.UserController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const base_response_1 = require("../../../libs/core/base/base.response");
const change_password_dto_1 = require("../dto/change-password.dto");
const update_notifications_dto_1 = require("../dto/update-notifications.dto");
const update_user_dto_1 = require("../dto/update-user-dto");
const user_toolkit_dto_1 = require("../dto/user-toolkit.dto");
const user_entity_1 = require("../entity/user.entity");
const user_service_1 = require("../services/user.service");
let UserController = class UserController {
    constructor(userService) {
        this.userService = userService;
    }
    async getAuthenticatedUser(user) {
        return await this.userService.getAuthenticatedUser(user);
    }
    async updateUser(updateUserDto, user) {
        const data = await this.userService.updateUser(updateUserDto, user);
        return base_response_1.BaseResponse.successResponse(data, 'User updated successfully');
    }
    async changePassword(updateUserDto, user) {
        const data = await this.userService.changePassword(updateUserDto, user);
        return base_response_1.BaseResponse.successResponse(data, 'Password updated successfully');
    }
    async getDashboard(user) {
        const data = await this.userService.getDashboard(user);
        return base_response_1.BaseResponse.successResponse(data, 'Dashboard data retrieved successfully');
    }
    async getUserNotifications(user) {
        const notifications = await this.userService.getUserNotificationsPreferences(user);
        return base_response_1.BaseResponse.successResponse(notifications, 'Notifications retrieved successfully');
    }
    async updateUserNotifications(updateNotificationPreferencesDto, user) {
        const data = await this.userService.updateUserNotificationsPreferences(updateNotificationPreferencesDto, user);
        return base_response_1.BaseResponse.successResponse(data, 'User notifications updated successfully');
    }
    async getUserSavedToolkits(user) {
        const data = await this.userService.getUserSavedToolkits(user);
        return base_response_1.BaseResponse.successResponse(data, 'User saved toolkits retrieved successfully');
    }
    async getUserSavedLocalTips(user) {
        const data = await this.userService.getUserSavedLocalTips(user);
        return base_response_1.BaseResponse.successResponse(data, 'User saved local tips retrieved successfully');
    }
    async createToolkit(user, dto) {
        const tk = await this.userService.createToolkit(user, dto);
        return base_response_1.BaseResponse.successResponse(tk, 'Toolkit created');
    }
    async listToolkits(user) {
        const list = await this.userService.listToolkits(user);
        return base_response_1.BaseResponse.successResponse(list, 'All toolkits fetched');
    }
    async getToolkit(user, id) {
        const tk = await this.userService.getToolkit(user, id);
        return base_response_1.BaseResponse.successResponse(tk, 'Toolkit details');
    }
    async downloadToolkit(user, id, res) {
        const url = await this.userService.getDownloadUrl(user, id);
        if (!url)
            return res.status(204).send();
        return res.redirect(url);
    }
    async editToolkit(user, id, dto) {
        const updated = await this.userService.updateToolkit(user, id, dto);
        return base_response_1.BaseResponse.successResponse(updated, 'Toolkit updated');
    }
    async removeToolkit(user, id) {
        await this.userService.deleteToolkit(user, id);
        return base_response_1.BaseResponse.successResponse(null, 'Toolkit deleted');
    }
};
exports.UserController = UserController;
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(''),
    openapi.ApiResponse({ status: 200, type: require("../entity/user.entity").User }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getAuthenticatedUser", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Patch)(''),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_user_dto_1.UpdateUserDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateUser", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Patch)('change-password'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [change_password_dto_1.ChangePasswordDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "changePassword", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('dashboard'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('notifications-preferences'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getUserNotifications", null);
__decorate([
    (0, common_1.Patch)('notifications-preferences'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_notifications_dto_1.UpdateNotificationPreferencesDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateUserNotifications", null);
__decorate([
    (0, common_1.Get)('saved-toolkits'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getUserSavedToolkits", null);
__decorate([
    (0, common_1.Get)('saved-local-tips'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getUserSavedLocalTips", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)('toolkits'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User,
        user_toolkit_dto_1.UserToolkitDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "createToolkit", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('toolkits'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "listToolkits", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('toolkits/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User, String]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getToolkit", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('toolkits/:id/download'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User, String, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "downloadToolkit", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Patch)('toolkits/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User, String, user_toolkit_dto_1.UserToolkitDto]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "editToolkit", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Delete)('toolkits/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User, String]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "removeToolkit", null);
exports.UserController = UserController = __decorate([
    (0, common_1.Controller)({
        path: 'user',
        version: '1',
    }),
    __metadata("design:paramtypes", [user_service_1.UserService])
], UserController);
//# sourceMappingURL=user.controller.js.map