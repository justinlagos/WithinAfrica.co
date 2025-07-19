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
exports.ExtraToolkitController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const common_2 = require("../../../libs/common");
const base_response_1 = require("../../../libs/core/base/base.response");
const extra_toolkit_service_1 = require("../service/extra-toolkit.service");
const util_1 = require("../../../libs/common/helpers/util");
let ExtraToolkitController = class ExtraToolkitController {
    constructor(extraToolkitService) {
        this.extraToolkitService = extraToolkitService;
    }
    async getBudgetEstimate(country, days, people, style) {
        const result = await this.extraToolkitService.getBudgetEstimate({
            country,
            days: parseInt(days, 10),
            people: parseInt(people, 10),
            style,
        });
        return base_response_1.BaseResponse.successResponse(result, 'Budget estimate calculated');
    }
    async getWeather(city1, city2, country) {
        const result = await this.extraToolkitService.getWeatherForCities(city1, city2, country);
        return base_response_1.BaseResponse.successResponse(result, 'Weather data fetched');
    }
    async getTimezone(city, country) {
        const result = await this.extraToolkitService.getTimezone(city, country);
        return base_response_1.BaseResponse.successResponse(result, 'Timezone data fetched');
    }
    async convertCurrency(from, to, amount) {
        const result = await this.extraToolkitService.convertCurrency(from, to, parseFloat(amount));
        return base_response_1.BaseResponse.successResponse(result, 'Currency converted');
    }
    async getConvertedBudgetPerDay(passportCountryCode, destinationCountryCode, people) {
        const result = await this.extraToolkitService.getConvertedBudgetPerDay({
            passportCountryCode,
            destinationCountryCode,
            people: people ? parseInt(people, 10) : 0,
        });
        return base_response_1.BaseResponse.successResponse(result, 'Budget per day calculated');
    }
    async getTravelMeta(country) {
        const result = await this.extraToolkitService.getTravelMeta(country);
        return base_response_1.BaseResponse.successResponse(result, 'Travel meta data fetched');
    }
    async getEmbassyInfo(passport, destination) {
        if (!passport || !destination) {
            throw new common_1.NotFoundException('Both passport and destination are required');
        }
        const embassyInfo = await this.extraToolkitService.getEmbassyDetails(passport, destination);
        return base_response_1.BaseResponse.successResponse(embassyInfo, 'Embassy information retrieved');
    }
    async getPlannerSummary(country, passport) {
        const meta = await this.extraToolkitService.getTravelMeta(country, passport);
        const { destination, passport: passportMeta } = meta;
        const passportCode = passportMeta?.code || '';
        const passportName = passportMeta?.name?.toLowerCase() || '';
        const travelMeta = {
            ...destination,
            passport: {
                code: passportCode,
                name: passportMeta?.name || passportCode,
            },
        };
        const city1 = destination.capital;
        const city2 = destination.states?.[1]?.name || null;
        const [budgetEstimate, weather, timezone, convertedCurrency, convertedBudgetPerDay, embassyInfo] = await Promise.allSettled([
            this.extraToolkitService.getBudgetEstimate({
                country: destination.code || country,
                days: 5,
                people: 1,
                style: common_2.TravelStyle.MID,
            }),
            this.extraToolkitService.getWeatherForCities(city1, city2, country),
            this.extraToolkitService.getTimezone(city1, country),
            this.extraToolkitService.convertCurrency(util_1.countryToCurrencyMap[passportCode] || 'USD', destination.currencyCode, 100),
            this.extraToolkitService.getConvertedBudgetPerDay({
                passportCountryCode: passportCode,
                destinationCountryCode: destination.code,
                people: 1,
            }),
            this.extraToolkitService.getEmbassyDetails(destination.code, passportCode),
        ]);
        const response = {
            budgetEstimate: budgetEstimate.status === 'fulfilled' ? budgetEstimate.value : null,
            weather: weather.status === 'fulfilled' ? weather.value : null,
            timezone: timezone.status === 'fulfilled' ? timezone.value : null,
            convertedCurrency: convertedCurrency.status === 'fulfilled' ? convertedCurrency.value : null,
            convertedBudgetPerDay: convertedBudgetPerDay.status === 'fulfilled'
                ? convertedBudgetPerDay.value
                : null,
            embassyInfo: embassyInfo.status === 'fulfilled' ? embassyInfo.value : null,
            errors: {
                budgetEstimate: budgetEstimate.status === 'rejected'
                    ? budgetEstimate.reason?.message || 'Service unavailable'
                    : null,
                weather: weather.status === 'rejected'
                    ? weather.reason?.message || 'Service unavailable'
                    : null,
                timezone: timezone.status === 'rejected'
                    ? timezone.reason?.message || 'Service unavailable'
                    : null,
                convertedCurrency: convertedCurrency.status === 'rejected'
                    ? convertedCurrency.reason?.message || 'Service unavailable'
                    : null,
                convertedBudgetPerDay: convertedBudgetPerDay.status === 'rejected'
                    ? convertedBudgetPerDay.reason?.message || 'Service unavailable'
                    : null,
                embassyInfo: embassyInfo.status === 'rejected'
                    ? embassyInfo.reason?.message || 'Embassy info unavailable'
                    : null,
            },
        };
        const filteredErrors = Object.fromEntries(Object.entries(response.errors).filter(([, value]) => value !== null));
        return base_response_1.BaseResponse.successResponse({
            ...response,
            errors: Object.keys(filteredErrors).length > 0 ? filteredErrors : undefined,
        }, 'Planner summary fetched successfully');
    }
};
exports.ExtraToolkitController = ExtraToolkitController;
__decorate([
    (0, common_1.Get)('planner/budget'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('days')),
    __param(2, (0, common_1.Query)('people')),
    __param(3, (0, common_1.Query)('style')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "getBudgetEstimate", null);
__decorate([
    (0, common_1.Get)('weather'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('city1')),
    __param(1, (0, common_1.Query)('city2')),
    __param(2, (0, common_1.Query)('country')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "getWeather", null);
__decorate([
    (0, common_1.Get)('timezone'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('city')),
    __param(1, (0, common_1.Query)('country')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "getTimezone", null);
__decorate([
    (0, common_1.Get)('convert'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __param(2, (0, common_1.Query)('amount')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "convertCurrency", null);
__decorate([
    (0, common_1.Get)('planner/converted-budget'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('passport')),
    __param(1, (0, common_1.Query)('destination')),
    __param(2, (0, common_1.Query)('people')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "getConvertedBudgetPerDay", null);
__decorate([
    (0, common_1.Get)('planner/travel-meta'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('country')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "getTravelMeta", null);
__decorate([
    (0, common_1.Get)('planner/embassy'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('passport')),
    __param(1, (0, common_1.Query)('destination')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "getEmbassyInfo", null);
__decorate([
    (0, common_1.Get)('planner/summary'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('passport')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ExtraToolkitController.prototype, "getPlannerSummary", null);
exports.ExtraToolkitController = ExtraToolkitController = __decorate([
    (0, common_1.Controller)({
        path: 'toolkit',
        version: '1',
    }),
    __metadata("design:paramtypes", [extra_toolkit_service_1.ExtraToolkitService])
], ExtraToolkitController);
//# sourceMappingURL=extratoolkit.controller.js.map