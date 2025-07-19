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
exports.RentalEntity = void 0;
const openapi = require("@nestjs/swagger");
const constants_1 = require("../../../libs/common/constants/constants");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
let RentalEntity = class RentalEntity extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, enum: require("../../../libs/common/constants/constants").RentalType }, pickupDate: { required: true, type: () => Date }, bookingReference: { required: true, type: () => String }, pickupTime: { required: true, type: () => String }, dropoffDate: { required: true, type: () => Date }, dropoffTime: { required: true, type: () => String }, includeDriver: { required: true, type: () => Boolean }, userId: { required: true, type: () => String }, email: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, title: { required: true, type: () => String }, phoneNumber: { required: true, type: () => String }, dateOfBirth: { required: true, type: () => Date }, rideClass: { required: true, type: () => String }, carName: { required: true, type: () => String }, totalSeats: { required: true, type: () => Number }, carType: { required: true, type: () => String }, bagsAccommodation: { required: true, type: () => Number }, hasAirConditioning: { required: true, type: () => Boolean }, price: { required: true, type: () => Number }, status: { required: true, type: () => String } };
    }
};
exports.RentalEntity = RentalEntity;
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: constants_1.RentalType,
        nullable: true
    }),
    __metadata("design:type", String)
], RentalEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)('timestamp', { nullable: true }),
    __metadata("design:type", Date)
], RentalEntity.prototype, "pickupDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true, nullable: true }),
    __metadata("design:type", String)
], RentalEntity.prototype, "bookingReference", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar', { nullable: true }),
    __metadata("design:type", String)
], RentalEntity.prototype, "pickupTime", void 0);
__decorate([
    (0, typeorm_1.Column)('timestamp', { nullable: true }),
    __metadata("design:type", Date)
], RentalEntity.prototype, "dropoffDate", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar', { nullable: true }),
    __metadata("design:type", String)
], RentalEntity.prototype, "dropoffTime", void 0);
__decorate([
    (0, typeorm_1.Column)('boolean', { default: false, nullable: true }),
    __metadata("design:type", Boolean)
], RentalEntity.prototype, "includeDriver", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar', { nullable: true }),
    __metadata("design:type", String)
], RentalEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar'),
    __metadata("design:type", String)
], RentalEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar'),
    __metadata("design:type", String)
], RentalEntity.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar'),
    __metadata("design:type", String)
], RentalEntity.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar'),
    __metadata("design:type", String)
], RentalEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar'),
    __metadata("design:type", String)
], RentalEntity.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.Column)('date'),
    __metadata("design:type", Date)
], RentalEntity.prototype, "dateOfBirth", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar', { nullable: true }),
    __metadata("design:type", String)
], RentalEntity.prototype, "rideClass", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar', { nullable: true }),
    __metadata("design:type", String)
], RentalEntity.prototype, "carName", void 0);
__decorate([
    (0, typeorm_1.Column)('int', { nullable: true }),
    __metadata("design:type", Number)
], RentalEntity.prototype, "totalSeats", void 0);
__decorate([
    (0, typeorm_1.Column)('varchar', { nullable: true }),
    __metadata("design:type", String)
], RentalEntity.prototype, "carType", void 0);
__decorate([
    (0, typeorm_1.Column)('int', { nullable: true }),
    __metadata("design:type", Number)
], RentalEntity.prototype, "bagsAccommodation", void 0);
__decorate([
    (0, typeorm_1.Column)('boolean', { nullable: true }),
    __metadata("design:type", Boolean)
], RentalEntity.prototype, "hasAirConditioning", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], RentalEntity.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['SEARCHING', 'SELECTED', 'BOOKED', 'COMPLETED', 'CANCELLED'],
        default: 'SEARCHING',
        nullable: true
    }),
    __metadata("design:type", String)
], RentalEntity.prototype, "status", void 0);
exports.RentalEntity = RentalEntity = __decorate([
    (0, typeorm_1.Entity)('rental')
], RentalEntity);
//# sourceMappingURL=rental.entity.js.map