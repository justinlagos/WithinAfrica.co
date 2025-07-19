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
exports.ToolkitController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const base_response_1 = require("../../../libs/core/base/base.response");
const toolkit_email_dto_1 = require("../dto/toolkit-email.dto");
const toolkit_service_1 = require("../service/toolkit.service");
const toolkit_data_populator_service_1 = require("../service/toolkit-data-populator.service");
const african_countries_1 = require("../../../libs/common/countries/african-countries");
let ToolkitController = class ToolkitController {
    constructor(toolkitService, toolkitDataPopulator) {
        this.toolkitService = toolkitService;
        this.toolkitDataPopulator = toolkitDataPopulator;
    }
    async downloadToolkit(country, res) {
        const { countryName, countryCode } = this.resolveCountryIdentifier(country);
        return await this.toolkitService.generateToolkitPDF(countryName, countryCode, res);
    }
    async emailToolkit(emailDto) {
        const { countryName, countryCode } = this.resolveCountryIdentifier(emailDto.country);
        const result = await this.toolkitService.emailToolkit(countryName, countryCode, emailDto);
        return base_response_1.BaseResponse.successResponse(result, `Travel toolkit for ${countryName} sent to ${emailDto.email}`);
    }
    resolveCountryIdentifier(identifier) {
        if (!identifier) {
            throw new Error('Country identifier is required');
        }
        const cleanIdentifier = identifier.trim();
        if (cleanIdentifier.length <= 3) {
            const countryByCode = (0, african_countries_1.findCountryByCode)(cleanIdentifier.toUpperCase());
            if (countryByCode) {
                return {
                    countryName: countryByCode.name,
                    countryCode: countryByCode.alpha2,
                };
            }
        }
        const countryByName = (0, african_countries_1.findCountryByName)(cleanIdentifier);
        if (countryByName) {
            return {
                countryName: countryByName.name,
                countryCode: countryByName.alpha2,
            };
        }
        const assumedCountryCode = cleanIdentifier.substring(0, 2).toUpperCase();
        return {
            countryName: this.capitalizeCountryName(cleanIdentifier),
            countryCode: assumedCountryCode,
        };
    }
    capitalizeCountryName(name) {
        return name
            .toLowerCase()
            .split(' ')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }
};
exports.ToolkitController = ToolkitController;
__decorate([
    (0, common_1.Get)('country/download/:country'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('country')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ToolkitController.prototype, "downloadToolkit", null);
__decorate([
    (0, common_1.Post)('country/email'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [toolkit_email_dto_1.EmailToolkitDto]),
    __metadata("design:returntype", Promise)
], ToolkitController.prototype, "emailToolkit", null);
exports.ToolkitController = ToolkitController = __decorate([
    (0, common_1.Controller)({
        path: 'toolkit',
        version: '1',
    }),
    __metadata("design:paramtypes", [toolkit_service_1.ToolkitService,
        toolkit_data_populator_service_1.ToolkitDataPopulator])
], ToolkitController);
//# sourceMappingURL=toolkit.controller.js.map