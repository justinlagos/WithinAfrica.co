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
exports.CarBooking = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
let CarBooking = class CarBooking extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String }, offerId: { required: true, type: () => String }, orderId: { required: true, type: () => String }, confirmNbr: { required: true, type: () => String }, provider: { required: true, type: () => String }, startLocationCode: { required: true, type: () => String }, endGeoCode: { required: true, type: () => String }, transferType: { required: true, type: () => String }, startDateTime: { required: true, type: () => String }, passengers: { required: true, type: () => Number }, status: { required: true, type: () => String }, cancellationReason: { required: true, type: () => String }, cancelledAt: { required: true, type: () => Date } };
    }
};
exports.CarBooking = CarBooking;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "offerId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "orderId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CarBooking.prototype, "confirmNbr", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "startLocationCode", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "endGeoCode", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "transferType", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CarBooking.prototype, "startDateTime", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], CarBooking.prototype, "passengers", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CarBooking.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CarBooking.prototype, "cancellationReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], CarBooking.prototype, "cancelledAt", void 0);
exports.CarBooking = CarBooking = __decorate([
    (0, typeorm_1.Entity)({ name: 'car_booking' })
], CarBooking);
//# sourceMappingURL=car-booking.entity.js.map