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
exports.BookCarOfferDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CarPassengerDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, title: { required: true, type: () => String }, contacts: { required: true, type: () => ({ phoneNumber: { required: true, type: () => String }, email: { required: true, type: () => String } }) }, billingAddress: { required: true, type: () => ({ line: { required: true, type: () => String }, zip: { required: true, type: () => String }, countryCode: { required: true, type: () => String }, cityName: { required: true, type: () => String } }) } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'First name', example: 'John' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CarPassengerDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last name', example: 'Doe' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CarPassengerDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Title', example: 'MR' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CarPassengerDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Contacts',
        example: { phoneNumber: '+33123456789', email: 'john@example.com' },
    }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Object)
], CarPassengerDto.prototype, "contacts", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Billing address',
        example: {
            line: '19 Avenue',
            zip: '75007',
            countryCode: 'FR',
            cityName: 'Paris',
        },
    }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Object)
], CarPassengerDto.prototype, "billingAddress", void 0);
class CreditCardDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { number: { required: true, type: () => String }, holderName: { required: true, type: () => String }, vendorCode: { required: true, type: () => String }, expiryDate: { required: true, type: () => String }, cvv: { required: true, type: () => String } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Card number', example: '4111111111111111' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreditCardDto.prototype, "number", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cardholder name', example: 'JOHN DOE' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreditCardDto.prototype, "holderName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor code (e.g., VI)', example: 'VI' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreditCardDto.prototype, "vendorCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Expiry date (MMYY)', example: '1026' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreditCardDto.prototype, "expiryDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'CVV', example: '123' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreditCardDto.prototype, "cvv", void 0);
class BookCarOfferDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { note: { required: true, type: () => String }, passengers: { required: true, type: () => [CarPassengerDto] }, payment: { required: true, type: () => ({ methodOfPayment: { required: true, type: () => String }, creditCard: { required: true, type: () => CreditCardDto } }) }, extraServices: { required: false }, equipment: { required: false }, corporation: { required: false, type: () => ({ address: { required: true, type: () => ({ line: { required: true, type: () => String }, zip: { required: true, type: () => String }, countryCode: { required: true, type: () => String }, cityName: { required: true, type: () => String } }) }, info: { required: true, type: () => ({ AU: { required: true, type: () => String }, CE: { required: true, type: () => String } }) } }) }, startConnectedSegment: { required: false, type: () => Object }, endConnectedSegment: { required: false, type: () => Object } };
    }
}
exports.BookCarOfferDto = BookCarOfferDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Note to the driver',
        example: 'Please meet at Gate 2',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookCarOfferDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'List of passengers', type: [CarPassengerDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CarPassengerDto),
    __metadata("design:type", Array)
], BookCarOfferDto.prototype, "passengers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payment method and card details' }),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Object)
], BookCarOfferDto.prototype, "payment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Optional extra services',
        required: false,
        example: [{ code: 'EWT', itemId: 'EWT0291' }],
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], BookCarOfferDto.prototype, "extraServices", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Optional equipment',
        required: false,
        example: [{ code: 'BBS' }],
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], BookCarOfferDto.prototype, "equipment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Optional corporation details', required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], BookCarOfferDto.prototype, "corporation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Start connected transport segment (optional)',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], BookCarOfferDto.prototype, "startConnectedSegment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'End connected transport segment (optional)',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], BookCarOfferDto.prototype, "endConnectedSegment", void 0);
//# sourceMappingURL=book-car-offer.dto.js.map