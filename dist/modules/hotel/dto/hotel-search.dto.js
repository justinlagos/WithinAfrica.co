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
exports.HotelSearchDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class RoomDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { adults: { required: true, type: () => Number, minimum: 1 }, children: { required: true, type: () => Number, minimum: 0 }, childAges: { required: true, type: () => [Number] } };
    }
}
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, swagger_1.ApiProperty)({ description: 'Number of adults in the room' }),
    __metadata("design:type", Number)
], RoomDto.prototype, "adults", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiProperty)({
        description: 'Number of children in the room (ignored by Amadeus)',
    }),
    __metadata("design:type", Number)
], RoomDto.prototype, "children", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsInt)({ each: true }),
    (0, swagger_1.ApiProperty)({
        description: 'Ages of each child (ignored by Amadeus)',
        example: [5, 8],
        default: [],
    }),
    __metadata("design:type", Array)
], RoomDto.prototype, "childAges", void 0);
class HotelSearchDto {
    constructor() {
        this.size = 10;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { destination: { required: true, type: () => String }, checkInDate: { required: true, type: () => String }, checkOutDate: { required: true, type: () => String }, rooms: { required: true, type: () => [RoomDto] }, sortBy: { required: false, type: () => String }, priceRange: { required: false, type: () => String }, propertyType: { required: false, type: () => String }, amenities: { required: false, type: () => String }, ratings: { required: false, type: () => String }, radius: { required: false, type: () => Number }, city_name: { required: false, type: () => String }, country_name: { required: false, type: () => String }, requiredCurrency: { required: false, type: () => String }, nationality: { required: false, type: () => String }, latitude: { required: false, type: () => Number }, longitude: { required: false, type: () => Number }, guests: { required: true, type: () => Number, minimum: 1 }, page: { required: false, type: () => Number, minimum: 1 }, size: { required: false, type: () => Number, default: 10, minimum: 1 } };
    }
}
exports.HotelSearchDto = HotelSearchDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ description: 'City or destination name (e.g., Dubai)' }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "destination", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiProperty)({ description: 'Check-in date (YYYY-MM-DD)' }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "checkInDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiProperty)({ description: 'Check-out date (YYYY-MM-DD)' }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "checkOutDate", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => RoomDto),
    (0, swagger_1.ApiProperty)({ type: [RoomDto], description: 'Room breakdown for search' }),
    __metadata("design:type", Array)
], HotelSearchDto.prototype, "rooms", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Sort by price, rating, etc.' }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Price range format: min-max (e.g., 100-500)',
    }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "priceRange", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Comma-separated property types (e.g., HOTEL, RESORT)',
    }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "propertyType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Comma-separated amenities (e.g., Wi-Fi,Pool)',
    }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "amenities", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Comma-separated star ratings (e.g., 3,4,5)',
    }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "ratings", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Search radius in KM' }),
    __metadata("design:type", Number)
], HotelSearchDto.prototype, "radius", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'City name (required for Trawex)' }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "city_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Country name (required for Trawex)' }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "country_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: '3-letter ISO currency code (e.g., USD)',
    }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "requiredCurrency", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lead guest nationality (2-letter ISO)' }),
    __metadata("design:type", String)
], HotelSearchDto.prototype, "nationality", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Latitude for geo-location search' }),
    __metadata("design:type", Number)
], HotelSearchDto.prototype, "latitude", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Longitude for geo-location search' }),
    __metadata("design:type", Number)
], HotelSearchDto.prototype, "longitude", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_transformer_1.Type)(() => Number),
    (0, swagger_1.ApiProperty)({ description: 'Total number of guests' }),
    __metadata("design:type", Number)
], HotelSearchDto.prototype, "guests", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Page number for pagination',
        default: 1,
    }),
    __metadata("design:type", Number)
], HotelSearchDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Results per page', default: 10 }),
    __metadata("design:type", Number)
], HotelSearchDto.prototype, "size", void 0);
//# sourceMappingURL=hotel-search.dto.js.map