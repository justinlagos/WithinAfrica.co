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
exports.AdminController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const common_2 = require("../../../libs/common");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const roles_decorator_1 = require("../../../libs/common/decorator/roles.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const roles_guard_1 = require("../../../libs/common/guards/roles.guard");
const base_response_1 = require("../../../libs/core/base/base.response");
const update_user_dto_1 = require("../dto/update-user-dto");
const user_entity_1 = require("../entity/user.entity");
const admin_service_1 = require("../services/admin.service");
let AdminController = class AdminController {
    constructor(adminService) {
        this.adminService = adminService;
    }
    async getAuthenticatedUser(user) {
        return await this.adminService.getAuthenticatedUser(user);
    }
    async updateUser(updateUserDto, user) {
        const data = await this.adminService.updateUser(updateUserDto, user);
        return base_response_1.BaseResponse.successResponse(data, 'User updated successfully');
    }
    async getStats() {
        const stats = await this.adminService.fetchStats();
        return base_response_1.BaseResponse.successResponse(stats, 'Stats fetched successfully');
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, common_1.Get)(''),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getAuthenticatedUser", null);
__decorate([
    (0, common_1.Patch)(''),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_user_dto_1.UpdateUserDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "updateUser", null);
__decorate([
    (0, common_1.Get)('stats'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getStats", null);
exports.AdminController = AdminController = __decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(common_2.UserRole.ADMIN),
    (0, common_1.Controller)({
        path: 'admin',
        version: '1',
    }),
    __metadata("design:paramtypes", [admin_service_1.AdminService])
], AdminController);
//# sourceMappingURL=admin.controller.js.map