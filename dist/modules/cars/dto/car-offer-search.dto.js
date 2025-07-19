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
exports.CarSearchDto = exports.CarOfferSearchDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CarPassengerDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { passengerTypeCode: { required: true, type: () => String }, age: { required: true, type: () => Number } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Passenger type (e.g., ADT for adult)',
        example: 'ADT',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CarPassengerDto.prototype, "passengerTypeCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Passenger age', example: 30 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CarPassengerDto.prototype, "age", void 0);
class CarOfferSearchDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { pickupLocation: { required: true, type: () => String }, dropoffLocation: { required: true, type: () => String }, pickupDateTime: { required: true, type: () => String }, dropoffDateTime: { required: true, type: () => String }, transferType: { required: true, type: () => String }, passengers: { required: true, type: () => Number }, providerCodes: { required: false, type: () => String }, passengerCharacteristics: { required: true, type: () => [CarPassengerDto] }, includeDriver: { required: true, type: () => Boolean } };
    }
}
exports.CarOfferSearchDto = CarOfferSearchDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'IATA pickup location code', example: 'CDG' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CarOfferSearchDto.prototype, "pickupLocation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'IATA dropoff location code', example: 'ORY' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CarOfferSearchDto.prototype, "dropoffLocation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Pickup date and time (ISO format)',
        example: '2025-08-15T14:00:00',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CarOfferSearchDto.prototype, "pickupDateTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Dropoff date and time (ISO format)',
        example: '2025-08-17T12:00:00',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CarOfferSearchDto.prototype, "dropoffDateTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transfer type', example: 'PRIVATE' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CarOfferSearchDto.prototype, "transferType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of passengers', example: 2 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CarOfferSearchDto.prototype, "passengers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Optional provider code',
        example: 'TXO',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CarOfferSearchDto.prototype, "providerCodes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of passenger characteristics',
        type: [CarPassengerDto],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CarPassengerDto),
    __metadata("design:type", Array)
], CarOfferSearchDto.prototype, "passengerCharacteristics", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Include driver in rental', example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CarOfferSearchDto.prototype, "includeDriver", void 0);
class CarSearchDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { pickupLocation: { required: true, type: () => String }, dropoffLocation: { required: true, type: () => String }, pickupDateTime: { required: true, type: () => String }, dropoffDateTime: { required: true, type: () => String }, includeDriver: { required: true, type: () => Boolean } };
    }
}
exports.CarSearchDto = CarSearchDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CarSearchDto.prototype, "pickupLocation", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CarSearchDto.prototype, "dropoffLocation", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CarSearchDto.prototype, "pickupDateTime", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CarSearchDto.prototype, "dropoffDateTime", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CarSearchDto.prototype, "includeDriver", void 0);
//# sourceMappingURL=car-offer-search.dto.js.map