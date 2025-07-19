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
exports.SelectRideDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const constants_1 = require("../../../libs/common/constants/constants");
const swagger_1 = require("@nestjs/swagger");
class SelectRideDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, enum: require("../../../libs/common/constants/constants").RentalType }, pickupLocation: { required: true, type: () => String }, dropoffLocation: { required: true, type: () => String }, pickupDate: { required: true, type: () => String }, pickupTime: { required: true, type: () => String }, dropoffDate: { required: true, type: () => String }, dropoffTime: { required: true, type: () => String }, includeDriver: { required: true, type: () => Boolean }, rideClass: { required: true, type: () => String }, carName: { required: true, type: () => String }, carType: { required: true, type: () => String }, totalSeats: { required: true, type: () => Number }, bagsAccommodation: { required: true, type: () => Number }, hasAirConditioning: { required: true, type: () => Boolean }, price: { required: true, type: () => Number } };
    }
}
exports.SelectRideDto = SelectRideDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of rental (enum)',
    }),
    (0, class_validator_1.IsEnum)(constants_1.RentalType),
    __metadata("design:type", String)
], SelectRideDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Pickup location identifier or name',
        example: 'Lagos Island',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "pickupLocation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Drop off location identifier or name',
        example: 'Victoria Island',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "dropoffLocation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date of pickup (ISO 8601 date string)',
        example: '2025-06-01',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "pickupDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Time of pickup (HH:mm)',
        example: '09:00',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "pickupTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date of drop off (ISO 8601 date string)',
        example: '2025-06-05',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "dropoffDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Time of drop off (HH:mm)',
        example: '17:30',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "dropoffTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to include a driver in the booking',
        example: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SelectRideDto.prototype, "includeDriver", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Class/category of the ride (e.g. Economy, Luxury)',
        example: 'Economy',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "rideClass", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Manufacturer and model of the car',
        example: 'Toyota Camry',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "carName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of car body (e.g. Sedan, SUV)',
        example: 'Sedan',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SelectRideDto.prototype, "carType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of seats in the car',
        example: 5,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Number)
], SelectRideDto.prototype, "totalSeats", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of bags the car can accommodate',
        example: 3,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Number)
], SelectRideDto.prototype, "bagsAccommodation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the car has air conditioning',
        example: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SelectRideDto.prototype, "hasAirConditioning", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Rental price for the selected ride',
        example: 120.50,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Number)
], SelectRideDto.prototype, "price", void 0);
//# sourceMappingURL=selectRide.dto.js.map