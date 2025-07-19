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
exports.HotelBookingWrapperDto = exports.HotelBookingDataDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class NameDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { title: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'MR' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], NameDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'BOB' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], NameDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'SMITH' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], NameDto.prototype, "lastName", void 0);
class ContactDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { phone: { required: true, type: () => String }, email: { required: true, type: () => String, format: "email" } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+33679278416' }),
    (0, class_validator_1.IsPhoneNumber)(),
    __metadata("design:type", String)
], ContactDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'bob.smith@email.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], ContactDto.prototype, "email", void 0);
class GuestAmadeusDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, name: { required: true, type: () => NameDto }, contact: { required: true, type: () => ContactDto } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], GuestAmadeusDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => NameDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NameDto),
    __metadata("design:type", NameDto)
], GuestAmadeusDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => ContactDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => ContactDto),
    __metadata("design:type", ContactDto)
], GuestAmadeusDto.prototype, "contact", void 0);
class CardDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { vendorCode: { required: true, type: () => String, enum: ['VI', 'MC', 'AX', 'DC'] }, cardNumber: { required: true, type: () => String, pattern: "/^\\d{13,19}$/" }, expiryDate: { required: true, type: () => String, pattern: "/^\\d{4}-(0[1-9]|1[0-2])$/" } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'VI', enum: ['VI', 'MC', 'AX', 'DC'] }),
    (0, class_validator_1.IsIn)(['VI', 'MC', 'AX', 'DC']),
    __metadata("design:type", String)
], CardDto.prototype, "vendorCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '4151289722471370' }),
    (0, class_validator_1.Matches)(/^\d{13,19}$/, {
        message: 'cardNumber must be between 13 and 19 digits',
    }),
    __metadata("design:type", String)
], CardDto.prototype, "cardNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-08' }),
    (0, class_validator_1.Matches)(/^\d{4}-(0[1-9]|1[0-2])$/, {
        message: 'expiryDate must be in YYYY-MM format',
    }),
    __metadata("design:type", String)
], CardDto.prototype, "expiryDate", void 0);
class PaymentAmadeusDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, method: { required: true, type: () => String, enum: ['creditCard'] }, card: { required: true, type: () => CardDto } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], PaymentAmadeusDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'creditCard' }),
    (0, class_validator_1.IsIn)(['creditCard']),
    __metadata("design:type", String)
], PaymentAmadeusDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => CardDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => CardDto),
    __metadata("design:type", CardDto)
], PaymentAmadeusDto.prototype, "card", void 0);
class RoomDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { guestIds: { required: true, type: () => [Number] }, paymentId: { required: true, type: () => Number }, specialRequest: { required: false, type: () => String } };
    }
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: [1] }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], RoomDto.prototype, "guestIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], RoomDto.prototype, "paymentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'I will arrive at midnight' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomDto.prototype, "specialRequest", void 0);
class HotelBookingDataDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { hotelId: { required: true, type: () => String }, offerId: { required: true, type: () => String }, guests: { required: true, type: () => [GuestAmadeusDto] }, payments: { required: true, type: () => [PaymentAmadeusDto] }, rooms: { required: true, type: () => [RoomDto] }, checkInDate: { required: true, type: () => String, pattern: "/^\\d{4}-\\d{2}-\\d{2}$/" }, checkOutDate: { required: true, type: () => String, pattern: "/^\\d{4}-\\d{2}-\\d{2}$/" } };
    }
}
exports.HotelBookingDataDto = HotelBookingDataDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ example: 'HLPAR266' }),
    __metadata("design:type", String)
], HotelBookingDataDto.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ZBC0IYFMFV' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], HotelBookingDataDto.prototype, "offerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [GuestAmadeusDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => GuestAmadeusDto),
    __metadata("design:type", Array)
], HotelBookingDataDto.prototype, "guests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [PaymentAmadeusDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PaymentAmadeusDto),
    __metadata("design:type", Array)
], HotelBookingDataDto.prototype, "payments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [RoomDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => RoomDto),
    __metadata("design:type", Array)
], HotelBookingDataDto.prototype, "rooms", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'checkInDate must be in YYYY-MM-DD format',
    }),
    __metadata("design:type", String)
], HotelBookingDataDto.prototype, "checkInDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'checkOutDate must be in YYYY-MM-DD format',
    }),
    __metadata("design:type", String)
], HotelBookingDataDto.prototype, "checkOutDate", void 0);
class HotelBookingWrapperDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { data: { required: true, type: () => require("./hotel-booking.dto").HotelBookingDataDto } };
    }
}
exports.HotelBookingWrapperDto = HotelBookingWrapperDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => HotelBookingDataDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => HotelBookingDataDto),
    __metadata("design:type", HotelBookingDataDto)
], HotelBookingWrapperDto.prototype, "data", void 0);
//# sourceMappingURL=hotel-booking.dto.js.map