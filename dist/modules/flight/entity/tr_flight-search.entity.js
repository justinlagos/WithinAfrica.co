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
exports.FlightSearch = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
let FlightSearch = class FlightSearch extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { from: { required: true, type: () => String }, to: { required: true, type: () => String }, departureDate: { required: true, type: () => String }, returnDate: { required: false, type: () => String }, passengers: { required: true, type: () => Number }, travelClass: { required: true, type: () => String }, userId: { required: true, type: () => String } };
    }
};
exports.FlightSearch = FlightSearch;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], FlightSearch.prototype, "from", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], FlightSearch.prototype, "to", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], FlightSearch.prototype, "departureDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightSearch.prototype, "returnDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], FlightSearch.prototype, "passengers", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'economy' }),
    __metadata("design:type", String)
], FlightSearch.prototype, "travelClass", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightSearch.prototype, "userId", void 0);
exports.FlightSearch = FlightSearch = __decorate([
    (0, typeorm_1.Entity)()
], FlightSearch);
//# sourceMappingURL=tr_flight-search.entity.js.map