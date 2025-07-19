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
exports.PassengerDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class PassengerDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { fullName: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, email: { required: true, type: () => String }, phone: { required: true, type: () => String }, dateOfBirth: { required: true, type: () => String }, passportNumber: { required: true, type: () => String }, gender: { required: true, type: () => String }, title: { required: true, type: () => Object }, nationality: { required: true, type: () => String }, passengerType: { required: true, type: () => Object }, passportIssueCountry: { required: true, type: () => String }, passportExpiryDate: { required: true, type: () => String }, passportIssueDate: { required: true, type: () => String } };
    }
}
exports.PassengerDto = PassengerDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "fullName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'James', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Boluwatife', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'example@gmail.com', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+2349900887765', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '03-09-2000', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "dateOfBirth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '00199', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "passportNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Male', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "gender", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Mr', required: true, }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Nigerian', required: false, }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "nationality", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'adult', required: false, }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "passengerType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Nigeria', required: false, }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "passportIssueCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-09-03', required: true, }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "passportExpiryDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-09-03', required: false, }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], PassengerDto.prototype, "passportIssueDate", void 0);
//# sourceMappingURL=passenger.dto.js.map