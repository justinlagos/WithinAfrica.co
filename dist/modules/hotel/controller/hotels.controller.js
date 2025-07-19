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
var HotelsController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const util_1 = require("../../../libs/common/helpers/util");
const base_paginated_1 = require("../../../libs/core/base/base.paginated");
const base_response_1 = require("../../../libs/core/base/base.response");
const user_entity_1 = require("../../auth/entity/user.entity");
const hotel_booking_dto_1 = require("../dto/hotel-booking.dto");
const hotel_search_dto_1 = require("../dto/hotel-search.dto");
const amadeus_service_1 = require("../service/amadeus.service");
const hotels_service_1 = require("../service/hotels.service");
let HotelsController = HotelsController_1 = class HotelsController {
    constructor(service, amadeusService) {
        this.service = service;
        this.amadeusService = amadeusService;
        this.logger = new common_1.Logger(HotelsController_1.name);
    }
    async search(body) {
        this.logger.debug(`Hotel search triggered with payload: ${JSON.stringify(body)}`);
        const dto = await (0, util_1.validateDto)(hotel_search_dto_1.HotelSearchDto, body);
        dto.guests = dto.rooms.reduce((sum, r) => sum + r.adults, 0);
        let resolvedCityName = dto.destination;
        if (dto.destination.length !== 3 ||
            dto.destination !== dto.destination.toUpperCase()) {
            this.logger.debug(`Resolving city keyword: ${dto.destination}`);
            const cities = await this.service.autocompleteCity(dto.destination);
            if (!cities.length) {
                throw new common_1.HttpException('Invalid city. Please verify your input.', common_1.HttpStatus.BAD_REQUEST);
            }
            dto.destination = cities[0].iataCode;
            resolvedCityName = cities[0].name || dto.destination;
            dto.city_name = cities[0].name;
            dto.country_name = cities[0].country || 'United Arab Emirates';
        }
        else {
            dto.city_name = resolvedCityName;
            dto.country_name = 'United Arab Emirates';
        }
        dto.resolvedCityName = resolvedCityName;
        const result = await this.service.searchHotels(dto);
        if (!result ||
            !Array.isArray(result.hotels) ||
            result.hotels.length === 0) {
            return base_paginated_1.PaginatedResponse.successResponse([], { page: dto.page, size: dto.size, total: 0 }, result?.message ||
                `No hotels with offers available in ${resolvedCityName}`);
        }
        return base_paginated_1.PaginatedResponse.successResponse(result.hotels, { page: dto.page, size: dto.size, total: result.total }, result.message || 'Hotels fetched successfully');
    }
    async getRooms(hotelId, query) {
        this.logger.log(`[GET /hotels/${hotelId}/rooms] Fetching room offers`);
        try {
            const rooms = await this.service.getHotelRooms(hotelId, query);
            return base_response_1.BaseResponse.successResponse(rooms, 'Hotel rooms fetched successfully');
        }
        catch (error) {
            this.logger.error(`[GET /hotels/${hotelId}/rooms] Failed`, error);
            throw new common_1.HttpException('Failed to fetch hotel room offers', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async bookHotel(offerId, bookingWrapper, user) {
        this.logger.debug('RAW booking wrapper:', JSON.stringify(bookingWrapper, null, 2));
        this.logger.log(`Booking hotel offer ${offerId} for user ${user.email}`);
        const { amadeusConfirmation, localBooking } = await this.amadeusService.bookHotel(offerId, bookingWrapper, user);
        return base_response_1.BaseResponse.successResponse({ amadeusConfirmation, localBooking }, 'Hotel booked successfully');
    }
    async getBookingHistory(query, status, user) {
        const result = await this.service.getBookingsByUser(user.id, {
            page: query.page,
            size: query.size,
            status: status,
        });
        const hasResults = result.data.length > 0;
        const message = hasResults
            ? 'Bookings fetched successfully'
            : status
                ? `No ${status.toUpperCase()} bookings found`
                : 'No bookings found';
        return base_paginated_1.PaginatedResponse.successResponse(result.data, result.pagination, message);
    }
    async cancelBooking(id, user) {
        const cancelled = await this.service.cancelBooking(id, user.id);
        return base_response_1.BaseResponse.successResponse(cancelled, 'Hotel booking cancelled successfully');
    }
    async autocompleteCity(keyword) {
        if (!keyword) {
            return base_response_1.BaseResponse.errorResponse('Keyword is required', 400);
        }
        const cities = await this.service.autocompleteCity(keyword);
        return base_response_1.BaseResponse.successResponse(cities, 'Cities fetched successfully');
    }
    async listAutocompleteCities(keyword) {
        if (!keyword) {
            return base_response_1.BaseResponse.errorResponse('Keyword is required', 400);
        }
        const cities = await this.service.getCitySuggestions(keyword);
        return base_response_1.BaseResponse.successResponse(cities, 'Matching cities fetched successfully');
    }
    async listHotelIdsByCity(cityCode) {
        const hotels = await this.service.getRawHotelsByCity(cityCode);
        return base_response_1.BaseResponse.successResponse(hotels, `Hotels in ${cityCode} listed`);
    }
    async getHotelDetails(hotelId, checkInDate, checkOutDate, adults, children, childAge, roomQuantity, currency) {
        if (!adults || isNaN(+adults)) {
            throw new common_1.HttpException('Adults parameter is required and must be a number', common_1.HttpStatus.BAD_REQUEST);
        }
        const guest = {
            adults: parseInt(adults),
        };
        if (children && !isNaN(+children)) {
            guest.children = parseInt(children);
        }
        if (childAge) {
            const ages = childAge
                .split(',')
                .map((a) => parseInt(a))
                .filter((n) => !isNaN(n));
            if (ages.length)
                guest.childAges = ages;
        }
        const result = await this.service.getHotelDetailsById(hotelId, {
            checkInDate,
            checkOutDate,
            guests: [guest],
            roomQuantity: roomQuantity ? parseInt(roomQuantity) : undefined,
            currency,
        });
        return base_response_1.BaseResponse.successResponse(result, 'Hotel details fetched');
    }
};
exports.HotelsController = HotelsController;
__decorate([
    (0, common_1.Post)('search'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [hotel_search_dto_1.HotelSearchDto]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':id/rooms'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "getRooms", null);
__decorate([
    (0, common_1.Post)('offer/:offerId/book'),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('offerId')),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ transform: true }))),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, hotel_booking_dto_1.HotelBookingWrapperDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "bookHotel", null);
__decorate([
    (0, common_1.Get)('bookings'),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "getBookingHistory", null);
__decorate([
    (0, common_1.Post)('cancel/:id'),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "cancelBooking", null);
__decorate([
    (0, common_1.Post)('autocomplete'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)('keyword')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "autocompleteCity", null);
__decorate([
    (0, common_1.Post)('autocomplete-list'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Body)('keyword')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "listAutocompleteCities", null);
__decorate([
    (0, common_1.Get)('city/:cityCode/hotel-ids'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('cityCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "listHotelIdsByCity", null);
__decorate([
    (0, common_1.Get)('details'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('hotelId')),
    __param(1, (0, common_1.Query)('checkInDate')),
    __param(2, (0, common_1.Query)('checkOutDate')),
    __param(3, (0, common_1.Query)('adults')),
    __param(4, (0, common_1.Query)('children')),
    __param(5, (0, common_1.Query)('childAge')),
    __param(6, (0, common_1.Query)('roomQuantity')),
    __param(7, (0, common_1.Query)('currency')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], HotelsController.prototype, "getHotelDetails", null);
exports.HotelsController = HotelsController = HotelsController_1 = __decorate([
    (0, common_1.Controller)({
        path: 'hotels',
        version: '1',
    }),
    __metadata("design:paramtypes", [hotels_service_1.HotelsService,
        amadeus_service_1.AmadeusService])
], HotelsController);
//# sourceMappingURL=hotels.controller.js.map