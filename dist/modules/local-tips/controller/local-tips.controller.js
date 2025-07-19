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
var LocalTipsController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTipsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const common_2 = require("../../../libs/common");
const countries_1 = require("../../../libs/common/countries/countries");
const roles_decorator_1 = require("../../../libs/common/decorator/roles.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const roles_guard_1 = require("../../../libs/common/guards/roles.guard");
const base_response_1 = require("../../../libs/core/base/base.response");
const local_tips_service_1 = require("../service/local-tips.service");
let LocalTipsController = LocalTipsController_1 = class LocalTipsController {
    constructor(localTipsService) {
        this.localTipsService = localTipsService;
        this.logger = new common_1.Logger(LocalTipsController_1.name);
    }
    async getSafety(countryCode) {
        const tips = await this.localTipsService.getByCountryCode(countryCode);
        const country = countries_1.countries.find((c) => c.code === tips.countryCode);
        const field = await this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'safety', tips.safety, country?.name || tips.countryCode);
        return base_response_1.BaseResponse.successResponse(field, 'Safety advisory retrieved successfully.');
    }
    async getCustoms(countryCode) {
        const tips = await this.localTipsService.getByCountryCode(countryCode);
        const country = countries_1.countries.find((c) => c.code === tips.countryCode);
        const field = await this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'customs', tips.customs, country?.name || tips.countryCode);
        return base_response_1.BaseResponse.successResponse(field, 'Customs information retrieved successfully.');
    }
    async getComms(countryCode) {
        const tips = await this.localTipsService.getByCountryCode(countryCode);
        const country = countries_1.countries.find((c) => c.code === tips.countryCode);
        const field = await this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'communication', tips.communication, country?.name || tips.countryCode);
        return base_response_1.BaseResponse.successResponse(field, 'Communication details retrieved successfully.');
    }
    async getFood(countryCode) {
        const tips = await this.localTipsService.getByCountryCode(countryCode);
        const country = countries_1.countries.find((c) => c.code === tips.countryCode);
        const field = await this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'foodNotes', tips.foodNotes, country?.name || tips.countryCode);
        return base_response_1.BaseResponse.successResponse(field, 'Food tips retrieved successfully.');
    }
    async getTransport(countryCode) {
        const tips = await this.localTipsService.getByCountryCode(countryCode);
        const country = countries_1.countries.find((c) => c.code === tips.countryCode);
        const field = await this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'transport', tips.transport, country?.name || tips.countryCode);
        return base_response_1.BaseResponse.successResponse(field, 'Transport tips retrieved successfully.');
    }
    async getFullOverview(countryCode, forceRefresh) {
        const tips = await this.localTipsService.getByCountryCode(countryCode, forceRefresh === 'true');
        return base_response_1.BaseResponse.successResponse(tips, 'Full local travel guide fetched');
    }
    async getStructuredOverview(countryCode) {
        const tips = await this.localTipsService.getByCountryCode(countryCode);
        const country = countries_1.countries.find((c) => c.code === tips.countryCode);
        const countryName = country?.name || tips.countryCode;
        const [safety, foodNotes, transport, communication, customs] = await Promise.all([
            this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'safety', tips.safety, countryName),
            this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'foodNotes', tips.foodNotes, countryName),
            this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'transport', tips.transport, countryName),
            this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'communication', tips.communication, countryName),
            this.localTipsService.regenerateFieldIfInvalid(tips.countryCode, 'customs', tips.customs, countryName),
        ]);
        return base_response_1.BaseResponse.successResponse({
            countryCode: tips.countryCode,
            countryName,
            flag: country?.emoji || '🌍',
            safety,
            foodNotes,
            transport,
            communication,
            customs,
        }, 'Structured travel guide retrieved successfully.');
    }
};
exports.LocalTipsController = LocalTipsController;
__decorate([
    (0, common_1.Get)(':countryCode/safety'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTipsController.prototype, "getSafety", null);
__decorate([
    (0, common_1.Get)(':countryCode/customs'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTipsController.prototype, "getCustoms", null);
__decorate([
    (0, common_1.Get)(':countryCode/comms'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTipsController.prototype, "getComms", null);
__decorate([
    (0, common_1.Get)(':countryCode/food'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTipsController.prototype, "getFood", null);
__decorate([
    (0, common_1.Get)(':countryCode/transport'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTipsController.prototype, "getTransport", null);
__decorate([
    (0, common_1.Get)(':countryCode/overview'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(common_2.UserRole.ADMIN),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __param(1, (0, common_1.Query)('forceRefresh')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LocalTipsController.prototype, "getFullOverview", null);
__decorate([
    (0, common_1.Get)(':countryCode/overview/structured'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocalTipsController.prototype, "getStructuredOverview", null);
exports.LocalTipsController = LocalTipsController = LocalTipsController_1 = __decorate([
    (0, common_1.Controller)({
        path: 'local-tips',
        version: '1',
    }),
    __metadata("design:paramtypes", [local_tips_service_1.LocalTipsService])
], LocalTipsController);
//# sourceMappingURL=local-tips.controller.js.map