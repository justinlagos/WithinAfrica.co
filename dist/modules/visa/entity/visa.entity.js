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
exports.Visa = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("../../../libs/common");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
let Visa = class Visa extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: true, type: () => String }, passportCountry: { required: true, type: () => String }, destinationCountry: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, passportNumber: { required: true, type: () => String }, nationality: { required: true, type: () => String }, email: { required: true, type: () => String }, arrivalDate: { required: true, type: () => Date }, departureDate: { required: true, type: () => Date }, accommodationDetails: { required: true, type: () => String }, purposeOfVisit: { required: true, enum: require("../../../libs/common/constants/constants").VisaPurpose }, status: { required: true, enum: require("../../../libs/common/constants/constants").VisaStatus }, trackingUrl: { required: true, type: () => String }, referenceNumber: { required: true, type: () => String }, provider: { required: true, type: () => String } };
    }
};
exports.Visa = Visa;
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Visa.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "passportCountry", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "destinationCountry", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "passportNumber", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "nationality", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], Visa.prototype, "arrivalDate", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], Visa.prototype, "departureDate", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "accommodationDetails", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Visa.prototype, "purposeOfVisit", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: common_1.VisaStatus.PENDING }),
    __metadata("design:type", String)
], Visa.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Visa.prototype, "trackingUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Visa.prototype, "referenceNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Visa.prototype, "provider", void 0);
exports.Visa = Visa = __decorate([
    (0, typeorm_1.Entity)({ name: 'visa' })
], Visa);
//# sourceMappingURL=visa.entity.js.map