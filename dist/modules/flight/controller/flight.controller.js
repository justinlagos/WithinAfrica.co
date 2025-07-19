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
exports.FlightController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const flight_service_1 = require("../serice/flight.service");
const tr_getFlight_dto_1 = require("../dto/tr_getFlight.dto");
const airport_service_1 = require("../serice/airport.service");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const base_response_1 = require("../../../libs/core/base/base.response");
const base_paginated_1 = require("../../../libs/core/base/base.paginated");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const user_entity_1 = require("../../auth/entity/user.entity");
const selectFlight_dto_1 = require("../dto/selectFlight.dto");
const flight_booking_dto_1 = require("../dto/flight-booking.dto");
let FlightController = class FlightController {
    constructor(flightService, airportService) {
        this.flightService = flightService;
        this.airportService = airportService;
    }
    async searchAirports(search) {
        if (!search || !search.trim()) {
            throw new common_1.BadRequestException('Query parameter search is required');
        }
        return this.airportService.search(search);
    }
    async searchFlights(dto) {
        const { data, pagination } = await this.flightService.getFlight(dto);
        return base_response_1.BaseResponse.successResponse({ data, pagination }, 'Flight offers retrieved successfully');
    }
    async bookFlight(dto, user) {
        const data = await this.flightService.saveBooking(dto, user.id);
        return base_response_1.BaseResponse.successResponse(data, 'Booking Saved Succesfully');
    }
    async getBookingById(id, user) {
        const data = await this.flightService.getBookingWithDetails(id, user.id);
        return base_response_1.BaseResponse.successResponse(data, 'Booking details retrieved successfully.');
    }
    async getAllBookings(query, user) {
        const { data, pagination } = await this.flightService.findAllBookings(query, user.id);
        return base_paginated_1.PaginatedResponse.successResponse(data, pagination, 'Bookings retrieved successfully.');
    }
    async getByReference(ref, user) {
        const booking = await this.flightService.findByBookingReference(ref, user.id);
        return base_response_1.BaseResponse.successResponse(booking, 'Booking retrieved by reference.');
    }
    async selectFlight(payload) {
        const result = await this.flightService.selectFlight(payload);
        return base_response_1.BaseResponse.successResponse(result, 'Flight selection recorded successfully');
    }
    async getRawOffer(sessionId, offerId) {
        const result = await this.flightService.getRawOfferBySessionAndId(sessionId, offerId);
        return base_response_1.BaseResponse.successResponse(result, 'raw offer retrieved successfully');
    }
    async getSeatMappp(sessionId, offerId) {
        const result = await this.flightService.getSeatMap(sessionId, offerId);
        return base_response_1.BaseResponse.successResponse(result, 'Flight seat map retrieved successfully');
    }
};
exports.FlightController = FlightController;
__decorate([
    (0, common_1.Get)('airports'),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "searchAirports", null);
__decorate([
    (0, common_1.Post)('search'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [tr_getFlight_dto_1.GetFlightDto]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "searchFlights", null);
__decorate([
    (0, common_1.Post)('book'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [flight_booking_dto_1.FlightBookingDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "bookFlight", null);
__decorate([
    (0, common_1.Get)('booking/:id'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "getBookingById", null);
__decorate([
    (0, common_1.Get)('bookings'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "getAllBookings", null);
__decorate([
    (0, common_1.Get)('booking-reference/:ref'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('ref')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "getByReference", null);
__decorate([
    (0, common_1.Post)('select'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [selectFlight_dto_1.SelectFlightDto]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "selectFlight", null);
__decorate([
    (0, common_1.Get)('raw/:sessionId/:offerId'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, common_1.Param)('offerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "getRawOffer", null);
__decorate([
    (0, common_1.Get)('mapper/:sessionId/:offerId'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, common_1.Param)('offerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], FlightController.prototype, "getSeatMappp", null);
exports.FlightController = FlightController = __decorate([
    (0, common_1.Controller)({
        path: 'flight',
        version: '1',
    }),
    __metadata("design:paramtypes", [flight_service_1.FlightService,
        airport_service_1.AirportService])
], FlightController);
//# sourceMappingURL=flight.controller.js.map