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
exports.FlightOfferEntity = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
let FlightOfferEntity = class FlightOfferEntity extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { searchSessionId: { required: true, type: () => String }, offerId: { required: true, type: () => String }, rawOffer: { required: true, type: () => Object }, locations: { required: true, type: () => Object }, carriers: { required: true, type: () => Object } };
    }
};
exports.FlightOfferEntity = FlightOfferEntity;
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightOfferEntity.prototype, "searchSessionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], FlightOfferEntity.prototype, "offerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlightOfferEntity.prototype, "rawOffer", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", Object)
], FlightOfferEntity.prototype, "locations", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: {} }),
    __metadata("design:type", Object)
], FlightOfferEntity.prototype, "carriers", void 0);
exports.FlightOfferEntity = FlightOfferEntity = __decorate([
    (0, typeorm_1.Entity)('flight_offers')
], FlightOfferEntity);
//# sourceMappingURL=flightOffer.entity.js.map