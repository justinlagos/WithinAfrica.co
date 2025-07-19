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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarHistoryResponseDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
class CarHistoryResponseDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { bookingReference: { required: true, type: () => String }, status: { required: true, type: () => String }, provider: { required: true, type: () => String }, pickupDateTime: { required: true, type: () => Date }, dropoffDateTime: { required: true, type: () => Date }, durationInHours: { required: true, type: () => Number }, cancelledAt: { required: false, type: () => Date } };
    }
}
exports.CarHistoryResponseDto = CarHistoryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'CAR-1723456789',
        description: 'Booking reference number',
    }),
    __metadata("design:type", String)
], CarHistoryResponseDto.prototype, "bookingReference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'booked',
        description: 'Booking status (booked, cancelled)',
    }),
    __metadata("design:type", String)
], CarHistoryResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Amadeus', description: 'Provider name' }),
    __metadata("design:type", String)
], CarHistoryResponseDto.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2025-08-15T14:00:00.000Z',
        description: 'Pickup datetime',
    }),
    __metadata("design:type", Date)
], CarHistoryResponseDto.prototype, "pickupDateTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2025-08-16T12:00:00.000Z',
        description: 'Dropoff datetime',
    }),
    __metadata("design:type", Date)
], CarHistoryResponseDto.prototype, "dropoffDateTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 22, description: 'Rental duration in hours' }),
    __metadata("design:type", Number)
], CarHistoryResponseDto.prototype, "durationInHours", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2025-08-14T18:00:00.000Z',
        required: false,
        description: 'Time of cancellation, if cancelled',
    }),
    __metadata("design:type", Date)
], CarHistoryResponseDto.prototype, "cancelledAt", void 0);
//# sourceMappingURL=car-history-response.dto.js.map