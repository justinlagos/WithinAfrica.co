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
exports.Flights = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
let Flights = class Flights extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { fromCity: { required: true, type: () => String }, fromAirport: { required: true, type: () => String }, toCity: { required: true, type: () => String }, toAirport: { required: true, type: () => String }, fromCountry: { required: true, type: () => String }, toCountry: { required: true, type: () => String }, departureDate: { required: true, type: () => Date }, returnDate: { required: false, type: () => Date }, isRoundTrip: { required: true, type: () => Boolean }, isMultiCity: { required: true, type: () => Boolean }, directFlightOnly: { required: true, type: () => Boolean }, flexibleDates: { required: true, type: () => Boolean }, includeNearbyAirports: { required: true, type: () => Boolean }, passengers: { required: true, type: () => Number }, airlineName: { required: true, type: () => String }, airlineCode: { required: true, type: () => String }, flightNumber: { required: true, type: () => String }, price: { required: true, type: () => Number }, departureTime: { required: true, type: () => Date }, arrivalTime: { required: true, type: () => Date }, stops: { required: true, type: () => Number }, departureSlot: { required: true, type: () => Object } };
    }
};
exports.Flights = Flights;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "fromCity", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "fromAirport", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "toCity", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "toAirport", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "fromCountry", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "toCountry", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Flights.prototype, "departureDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Flights.prototype, "returnDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Flights.prototype, "isRoundTrip", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Flights.prototype, "isMultiCity", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Flights.prototype, "directFlightOnly", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Flights.prototype, "flexibleDates", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Flights.prototype, "includeNearbyAirports", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Flights.prototype, "passengers", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "airlineName", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "airlineCode", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Flights.prototype, "flightNumber", void 0);
__decorate([
    (0, typeorm_1.Column)('float'),
    __metadata("design:type", Number)
], Flights.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Flights.prototype, "departureTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Flights.prototype, "arrivalTime", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Flights.prototype, "stops", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Flights.prototype, "departureSlot", void 0);
exports.Flights = Flights = __decorate([
    (0, typeorm_1.Entity)({ name: 'flights' })
], Flights);
//# sourceMappingURL=flight.entity.js.map