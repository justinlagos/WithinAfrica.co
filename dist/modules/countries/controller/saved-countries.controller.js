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
exports.SavedCountryController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const base_response_1 = require("../../../libs/core/base/base.response");
const user_entity_1 = require("../../auth/entity/user.entity");
const save_country_dto_1 = require("../dto/save-country-dto");
const savedCountry_service_1 = require("../service/savedCountry.service");
let SavedCountryController = class SavedCountryController {
    constructor(savedCountryService) {
        this.savedCountryService = savedCountryService;
    }
    async saveCountry(saveCountryDto, user) {
        const data = await this.savedCountryService.saveCountry(saveCountryDto, user);
        return base_response_1.BaseResponse.successResponse(data, 'Country saved successfully');
    }
    async getUserSavedCountries(user) {
        const data = await this.savedCountryService.getUserSavedCountries(user);
        return base_response_1.BaseResponse.successResponse(data, 'Saved countries retrieved successfully');
    }
    async getSavedCountryDetails(countryCode, user) {
        const data = await this.savedCountryService.getSavedCountryDetails(countryCode, user);
        return base_response_1.BaseResponse.successResponse(data, 'Saved country details retrieved successfully');
    }
    async checkIfCountryIsSaved(countryCode, user) {
        const data = await this.savedCountryService.checkIfCountryIsSaved(countryCode, user);
        return base_response_1.BaseResponse.successResponse(data, 'Country save status retrieved successfully');
    }
    async removeSavedCountry(countryCode, user) {
        const data = await this.savedCountryService.removeSavedCountry(countryCode, user);
        return base_response_1.BaseResponse.successResponse(data, 'Country removed successfully');
    }
};
exports.SavedCountryController = SavedCountryController;
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)(''),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [save_country_dto_1.SaveCountryDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], SavedCountryController.prototype, "saveCountry", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(''),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_entity_1.User]),
    __metadata("design:returntype", Promise)
], SavedCountryController.prototype, "getUserSavedCountries", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(':countryCode'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], SavedCountryController.prototype, "getSavedCountryDetails", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)(':countryCode/check'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], SavedCountryController.prototype, "checkIfCountryIsSaved", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Delete)(':countryCode'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('countryCode')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], SavedCountryController.prototype, "removeSavedCountry", null);
exports.SavedCountryController = SavedCountryController = __decorate([
    (0, common_1.Controller)({
        path: 'saved-countries',
        version: '1',
    }),
    __metadata("design:paramtypes", [savedCountry_service_1.SavedCountryService])
], SavedCountryController);
//# sourceMappingURL=saved-countries.controller.js.map