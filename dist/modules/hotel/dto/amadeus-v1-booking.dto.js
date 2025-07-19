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
exports.HotelOrderWrapperDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class GuestOrderDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { tid: { required: true, type: () => Number }, title: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, phone: { required: true, type: () => String }, email: { required: true, type: () => String, format: "email" } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GuestOrderDto.prototype, "tid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'MR' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GuestOrderDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'BOB' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GuestOrderDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'SMITH' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GuestOrderDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+33679278416' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GuestOrderDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'bob.smith@email.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], GuestOrderDto.prototype, "email", void 0);
class TravelAgentContactDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { email: { required: true, type: () => String, format: "email" } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'bob.smith@email.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], TravelAgentContactDto.prototype, "email", void 0);
class TravelAgentDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { contact: { required: true, type: () => TravelAgentContactDto } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => TravelAgentContactDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => TravelAgentContactDto),
    __metadata("design:type", TravelAgentContactDto)
], TravelAgentDto.prototype, "contact", void 0);
class RoomAssociationDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { guestReferences: { required: true }, hotelOfferId: { required: true, type: () => String } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({
        example: [{ guestReference: '1' }],
        type: 'array',
        items: { type: 'object' }
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], RoomAssociationDto.prototype, "guestReferences", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'H42BAN43WE' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomAssociationDto.prototype, "hotelOfferId", void 0);
class PaymentCardInfoDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { vendorCode: { required: true, type: () => String, enum: ['VI', 'MC', 'AX', 'DC'] }, cardNumber: { required: true, type: () => String }, expiryDate: { required: true, type: () => String }, holderName: { required: true, type: () => String } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'VI', enum: ['VI', 'MC', 'AX', 'DC'] }),
    (0, class_validator_1.IsIn)(['VI', 'MC', 'AX', 'DC']),
    __metadata("design:type", String)
], PaymentCardInfoDto.prototype, "vendorCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '4151289722471370' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PaymentCardInfoDto.prototype, "cardNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-08' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PaymentCardInfoDto.prototype, "expiryDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'BOB SMITH' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PaymentCardInfoDto.prototype, "holderName", void 0);
class PaymentCardDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { paymentCardInfo: { required: true, type: () => PaymentCardInfoDto } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => PaymentCardInfoDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => PaymentCardInfoDto),
    __metadata("design:type", PaymentCardInfoDto)
], PaymentCardDto.prototype, "paymentCardInfo", void 0);
class PaymentOrderDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { method: { required: true, type: () => String, enum: ['CREDIT_CARD'] }, paymentCard: { required: true, type: () => PaymentCardDto } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'CREDIT_CARD' }),
    (0, class_validator_1.IsIn)(['CREDIT_CARD']),
    __metadata("design:type", String)
], PaymentOrderDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => PaymentCardDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => PaymentCardDto),
    __metadata("design:type", PaymentCardDto)
], PaymentOrderDto.prototype, "paymentCard", void 0);
class HotelOrderWrapperDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { type: { required: true, type: () => String }, guests: { required: true, type: () => [GuestOrderDto] }, travelAgent: { required: true, type: () => TravelAgentDto }, roomAssociations: { required: true, type: () => [RoomAssociationDto] }, payment: { required: true, type: () => PaymentOrderDto } };
    }
}
exports.HotelOrderWrapperDto = HotelOrderWrapperDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'hotel-order' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], HotelOrderWrapperDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [GuestOrderDto] }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => GuestOrderDto),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], HotelOrderWrapperDto.prototype, "guests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => TravelAgentDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => TravelAgentDto),
    __metadata("design:type", TravelAgentDto)
], HotelOrderWrapperDto.prototype, "travelAgent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [RoomAssociationDto] }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => RoomAssociationDto),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], HotelOrderWrapperDto.prototype, "roomAssociations", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => PaymentOrderDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => PaymentOrderDto),
    __metadata("design:type", PaymentOrderDto)
], HotelOrderWrapperDto.prototype, "payment", void 0);
//# sourceMappingURL=amadeus-v1-booking.dto.js.map