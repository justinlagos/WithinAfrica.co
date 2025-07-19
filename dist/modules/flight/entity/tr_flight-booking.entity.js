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
exports.FlightBooking = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
const tr_flight_search_entity_1 = require("./tr_flight-search.entity");
const travel_addOns_dto_1 = require("../dto/travel-addOns.dto");
const seat_selection_dto_1 = require("../dto/seat-selection.dto");
const extra_options_dto_1 = require("../dto/extra-options.dto");
let FlightBooking = class FlightBooking extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { search: { required: true, type: () => require("./tr_flight-search.entity").FlightSearch }, bookingReference: { required: true, type: () => String }, userId: { required: true, type: () => String }, firstName: { required: true, type: () => String }, sessionId: { required: true, type: () => String }, offerId: { required: true, type: () => String }, lastName: { required: true, type: () => String }, email: { required: true, type: () => String }, phone: { required: true, type: () => String }, passengerDetails: { required: true, type: () => [require("../dto/passenger.dto").PassengerDto] }, travelAddOns: { required: true, type: () => require("../dto/travel-addOns.dto").TravelAddOnsDto }, seatSelection: { required: true, type: () => require("../dto/seat-selection.dto").SeatSelectionDto }, extraOptions: { required: true, type: () => require("../dto/extra-options.dto").ExtraOptionsDto }, flightDetails: { required: true, type: () => Object }, departureTime: { required: true, type: () => Date }, arrivalTime: { required: true, type: () => Date }, flightOrderId: { required: false, type: () => String } };
    }
};
exports.FlightBooking = FlightBooking;
__decorate([
    (0, typeorm_1.ManyToOne)(() => tr_flight_search_entity_1.FlightSearch),
    __metadata("design:type", tr_flight_search_entity_1.FlightSearch)
], FlightBooking.prototype, "search", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], FlightBooking.prototype, "bookingReference", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "sessionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "offerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Array)
], FlightBooking.prototype, "passengerDetails", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", travel_addOns_dto_1.TravelAddOnsDto)
], FlightBooking.prototype, "travelAddOns", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", seat_selection_dto_1.SeatSelectionDto)
], FlightBooking.prototype, "seatSelection", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", extra_options_dto_1.ExtraOptionsDto)
], FlightBooking.prototype, "extraOptions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlightBooking.prototype, "flightDetails", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Date)
], FlightBooking.prototype, "departureTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Date)
], FlightBooking.prototype, "arrivalTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightBooking.prototype, "flightOrderId", void 0);
exports.FlightBooking = FlightBooking = __decorate([
    (0, typeorm_1.Entity)()
], FlightBooking);
//# sourceMappingURL=tr_flight-booking.entity.js.map