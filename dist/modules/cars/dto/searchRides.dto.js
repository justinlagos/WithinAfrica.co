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
exports.SearchRidesDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const constants_1 = require("../../../libs/common/constants/constants");
const swagger_1 = require("@nestjs/swagger");
class SearchRidesDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, enum: require("../../../libs/common/constants/constants").RentalType }, pickupLocation: { required: true, type: () => String }, dropoffLocation: { required: true, type: () => String }, pickupDate: { required: true, type: () => String }, pickupTime: { required: true, type: () => String }, dropoffDate: { required: true, type: () => String }, dropoffTime: { required: true, type: () => String }, includeDriver: { required: true, type: () => Boolean } };
    }
}
exports.SearchRidesDto = SearchRidesDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of rental (enum)',
        enum: constants_1.RentalType,
    }),
    (0, class_validator_1.IsEnum)(constants_1.RentalType),
    __metadata("design:type", String)
], SearchRidesDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Pickup location identifier or name',
        example: 'Lagos Island',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchRidesDto.prototype, "pickupLocation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Drop off location identifier or name',
        example: 'Victoria Island',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchRidesDto.prototype, "dropoffLocation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date of pickup (ISO 8601 date string)',
        example: '2025-06-01',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SearchRidesDto.prototype, "pickupDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Time of pickup (HH:mm)',
        example: '09:00',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchRidesDto.prototype, "pickupTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date of drop off (ISO 8601 date string)',
        example: '2025-06-05',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SearchRidesDto.prototype, "dropoffDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Time of drop off (HH:mm)',
        example: '17:30',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SearchRidesDto.prototype, "dropoffTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to include a driver in the booking',
        example: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SearchRidesDto.prototype, "includeDriver", void 0);
//# sourceMappingURL=searchRides.dto.js.map