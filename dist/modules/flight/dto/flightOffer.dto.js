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
exports.FlightOfferDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class FlightOfferDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { sessionId: { required: true, type: () => String }, offerId: { required: true, type: () => String }, fareSourceCode: { required: true, type: () => String }, flightNumber: { required: true, type: () => String }, airlineCode: { required: true, type: () => String }, airlineName: { required: true, type: () => String }, flightOrigin: { required: true, type: () => String }, flightDestination: { required: true, type: () => String }, originName: { required: true, type: () => String }, destinationName: { required: true, type: () => String }, departureTime: { required: true, type: () => String }, arrivalTime: { required: true, type: () => String }, duration: { required: true, type: () => String }, price: { required: true, type: () => Number }, currency: { required: true, type: () => String }, availableSeats: { required: true, type: () => Number }, numberOfStops: { required: true, type: () => Number }, cabinClass: { required: true, type: () => String }, lastTicketingDate: { required: true, type: () => String }, lastTicketingDateTime: { required: true, type: () => String } };
    }
}
exports.FlightOfferDto = FlightOfferDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'dd538660-bb45-41e1-ad7d-12ac130fddbe' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "sessionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "offerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'TOWLGW' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "fareSourceCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'P47579' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "flightNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'P4' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "airlineCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'AIR PEACE LIMITED' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "airlineName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'LGW' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "flightOrigin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'LOS' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "flightDestination", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'LON, GB' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "originName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'LOS, NG' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "destinationName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-06-09T11:10:00' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "departureTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-06-09T17:50:00' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "arrivalTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'PT6H40M' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "duration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 755.90 }),
    __metadata("design:type", Number)
], FlightOfferDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 9 }),
    __metadata("design:type", Number)
], FlightOfferDto.prototype, "availableSeats", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0 }),
    __metadata("design:type", Number)
], FlightOfferDto.prototype, "numberOfStops", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ECONOMY' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "cabinClass", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-05-20' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "lastTicketingDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-05-20' }),
    __metadata("design:type", String)
], FlightOfferDto.prototype, "lastTicketingDateTime", void 0);
//# sourceMappingURL=flightOffer.dto.js.map