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
exports.VisaController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const base_paginated_1 = require("../../../libs/core/base/base.paginated");
const base_response_1 = require("../../../libs/core/base/base.response");
const user_entity_1 = require("../../auth/entity/user.entity");
const visa_application_dto_1 = require("../dto/visa-application.dto");
const visa_service_1 = require("../service/visa.service");
const check_eligibilty_dto_1 = require("../dto/check-eligibilty.dto");
let VisaController = class VisaController {
    constructor(service) {
        this.service = service;
    }
    async apply(dto) {
        const visa = await this.service.submitApplication(dto);
        return base_response_1.BaseResponse.successResponse(visa, 'Visa application submitted successfully');
    }
    async update(dto, applicationId) {
        const visa = await this.service.updateApplication(dto, applicationId);
        return base_response_1.BaseResponse.successResponse(visa, 'Visa application updated successfully');
    }
    async getAllApplications(query, user) {
        const data = await this.service.getAllApplications(query, user);
        return base_paginated_1.PaginatedResponse.successResponse(data.data, data.pagination, 'Visa applications retrieved successfully');
    }
    async getApplication(applicationId, user) {
        const data = await this.service.getApplication(applicationId, user);
        return base_response_1.BaseResponse.successResponse(data, 'Visa application retrieved successfully');
    }
    async checkStatus(applicationId, user) {
        const application = await this.service.getApplication(applicationId, user);
        if (!application) {
            return base_response_1.BaseResponse.errorResponse('Application not found', 404);
        }
        const status = await this.service.checkApplicationStatus(applicationId, application);
        return base_response_1.BaseResponse.successResponse(status, 'Application status retrieved successfully');
    }
    async cancel(applicationId, user) {
        const application = await this.service.getApplication(applicationId, user);
        if (!application) {
            return base_response_1.BaseResponse.errorResponse('Application not found', 404);
        }
        const canceledApplication = await this.service.cancelApplication(applicationId);
        return base_response_1.BaseResponse.successResponse(canceledApplication, 'Visa application cancelled successfully');
    }
    async checkEligibility(checkEligibilityDto) {
        const { nationality, destination, purpose, origin, currency, locale } = checkEligibilityDto;
        const isEligible = await this.service.checkEligibility(nationality, destination, purpose, origin, currency, locale);
        return base_response_1.BaseResponse.successResponse(isEligible, 'Eligibility check completed');
    }
    async getFees(nationality, destination, visaType) {
        const fees = await this.service.getVisaFees(nationality, destination, visaType);
        return base_response_1.BaseResponse.successResponse(fees, 'Visa fees retrieved successfully');
    }
    async getProcessingTime(destination, visaType) {
        const processingTime = await this.service.getProcessingTime(destination, visaType);
        return base_response_1.BaseResponse.successResponse(processingTime, 'Processing time retrieved successfully');
    }
    async trackByTrackingNumber(trackingNumber) {
        const application = await this.service.trackByTrackingNumber(trackingNumber);
        return base_response_1.BaseResponse.successResponse(application, 'Application tracked successfully');
    }
};
exports.VisaController = VisaController;
__decorate([
    (0, common_1.Post)('apply'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [visa_application_dto_1.VisaApplicationDto]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "apply", null);
__decorate([
    (0, common_1.Put)('update/:applicationId'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([
        { name: 'passportPhoto', maxCount: 1 },
        { name: 'passportCopy', maxCount: 1 },
        { name: 'additionalDocuments', maxCount: 5 },
    ])),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Param)('applicationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [visa_application_dto_1.VisaApplicationDto, String]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('get-all'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "getAllApplications", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('get-application/:applicationId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('applicationId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "getApplication", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('check-status/:applicationId'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('applicationId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "checkStatus", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)('cancel/:applicationId'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('applicationId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "cancel", null);
__decorate([
    (0, common_1.Get)('check-eligibility'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [check_eligibilty_dto_1.CheckEligibilityDto]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "checkEligibility", null);
__decorate([
    (0, common_1.Get)('fees'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('nationality')),
    __param(1, (0, common_1.Query)('destination')),
    __param(2, (0, common_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "getFees", null);
__decorate([
    (0, common_1.Get)('processing-time'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('destination')),
    __param(1, (0, common_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "getProcessingTime", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Get)('track/:trackingNumber'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('trackingNumber')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VisaController.prototype, "trackByTrackingNumber", null);
exports.VisaController = VisaController = __decorate([
    (0, common_1.Controller)({
        path: 'visa',
        version: '1',
    }),
    __metadata("design:paramtypes", [visa_service_1.VisaService])
], VisaController);
//# sourceMappingURL=visa.controller.js.map