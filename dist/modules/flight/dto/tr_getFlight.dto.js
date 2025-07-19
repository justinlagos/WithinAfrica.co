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
exports.GetFlightDto = exports.JourneyType = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
var JourneyType;
(function (JourneyType) {
    JourneyType["ONE_WAY"] = "OneWay";
    JourneyType["ROUND_TRIP"] = "RoundTrip";
    JourneyType["MULTI_CITY"] = "MultiCity";
})(JourneyType || (exports.JourneyType = JourneyType = {}));
class GetFlightDto {
    constructor() {
        this.page = 1;
        this.size = 10;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { from: { required: true, type: () => String }, to: { required: true, type: () => String }, departureDate: { required: true, type: () => String }, returnDate: { required: false, type: () => String }, adults: { required: false, type: () => Number, minimum: 1 }, children: { required: false, type: () => Number, minimum: 0 }, infants: { required: false, type: () => Number, minimum: 0 }, cabin: { required: false, type: () => String }, travelClass: { required: false, type: () => String }, journeyType: { required: true, enum: require("./tr_getFlight.dto").JourneyType }, nonStop: { required: true, type: () => String }, currency: { required: true, type: () => String }, page: { required: false, type: () => Number, default: 1 }, size: { required: false, type: () => Number, default: 10 } };
    }
}
exports.GetFlightDto = GetFlightDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'LOS', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ABV', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-10-10', required: true }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "departureDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-10-10os', required: false, }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "returnDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of adults',
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], GetFlightDto.prototype, "adults", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of children',
        example: 0,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], GetFlightDto.prototype, "children", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of infants',
        example: 0,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], GetFlightDto.prototype, "infants", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "cabin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Travel class (e.g., First, Business, Economy)',
        example: 'Economy',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "travelClass", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Journey type (e.g., OneWay, RoundTrip, MultiCity)',
        enum: JourneyType,
        example: JourneyType.ONE_WAY,
    }),
    (0, class_validator_1.IsEnum)(JourneyType),
    __metadata("design:type", String)
], GetFlightDto.prototype, "journeyType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "nonStop", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetFlightDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetFlightDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetFlightDto.prototype, "size", void 0);
//# sourceMappingURL=tr_getFlight.dto.js.map