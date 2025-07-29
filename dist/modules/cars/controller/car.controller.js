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
exports.CarController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const base_paginated_1 = require("../../../libs/core/base/base.paginated");
const base_response_1 = require("../../../libs/core/base/base.response");
const user_entity_1 = require("../../auth/entity/user.entity");
const bookRide_dto_1 = require("../dto/bookRide.dto");
const searchRides_dto_1 = require("../dto/searchRides.dto");
const selectRide_dto_1 = require("../dto/selectRide.dto");
const car_service_1 = require("../service/car.service");
let CarController = class CarController {
    constructor(carService) {
        this.carService = carService;
    }
    async searchRides(searchDto) {
        return await this.carService.searchRides(searchDto);
    }
    async selectRide(selectDto) {
        return await this.carService.selectRide(selectDto);
    }
    async bookRide(bookDto, user) {
        console.log('Current user from token:', user);
        console.log('User ID:', user.id);
        console.log('User ID type:', typeof user.id);
        return await this.carService.bookRide(bookDto, user.id);
    }
    async getAllBookings(query, user) {
        const { data, pagination } = await this.carService.findAllBookings(query, user.id);
        return base_paginated_1.PaginatedResponse.successResponse(data, pagination, 'Bookings retrieved successfully.');
    }
    async getBookingDetails(bookingId, user) {
        const booking = await this.carService.findByIdForUser(bookingId, user.id);
        return base_response_1.BaseResponse.successResponse(booking, 'Booking retrieved successfully.');
    }
    async getBookingByReference(reference, user) {
        const booking = await this.carService.findByBookingReference(reference, user.id);
        return base_response_1.BaseResponse.successResponse(booking, 'Booking retrieved by reference.');
    }
};
exports.CarController = CarController;
__decorate([
    (0, common_1.Post)('search-rides'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [searchRides_dto_1.SearchRidesDto]),
    __metadata("design:returntype", Promise)
], CarController.prototype, "searchRides", null);
__decorate([
    (0, common_1.Post)('select-ride'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [selectRide_dto_1.SelectRideDto]),
    __metadata("design:returntype", Promise)
], CarController.prototype, "selectRide", null);
__decorate([
    (0, common_1.Post)('book'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bookRide_dto_1.BookRideDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], CarController.prototype, "bookRide", null);
__decorate([
    (0, common_1.Get)('bookings'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], CarController.prototype, "getAllBookings", null);
__decorate([
    (0, common_1.Get)('booking/:bookingId'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('bookingId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], CarController.prototype, "getBookingDetails", null);
__decorate([
    (0, common_1.Get)('booking-reference/:reference'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('reference')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], CarController.prototype, "getBookingByReference", null);
exports.CarController = CarController = __decorate([
    (0, common_1.Controller)({
        path: 'car',
        version: '1',
    }),
    __metadata("design:paramtypes", [car_service_1.CarService])
], CarController);
//# sourceMappingURL=car.controller.js.map