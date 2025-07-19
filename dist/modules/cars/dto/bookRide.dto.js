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
exports.BookRideDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class BookRideDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, title: { required: true, type: () => String }, email: { required: true, type: () => String }, phoneNumber: { required: true, type: () => String }, dateOfBirth: { required: true, type: () => String } };
    }
}
exports.BookRideDto = BookRideDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'First name of the person booking',
        example: 'Jane',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookRideDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last name of the person booking',
        example: 'Doe',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookRideDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Title (e.g. Mr, Mrs, Miss)',
        example: 'Mr',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookRideDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address of the person booking',
        example: 'jane.doe@example.com',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookRideDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Phone number of the person booking',
        example: '+2348012345678',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BookRideDto.prototype, "phoneNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date of birth (ISO 8601 date string)',
        example: '1985-04-12',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], BookRideDto.prototype, "dateOfBirth", void 0);
//# sourceMappingURL=bookRide.dto.js.map