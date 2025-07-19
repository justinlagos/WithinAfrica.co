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
exports.VisaApplicationDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const common_1 = require("../../../libs/common");
class VisaApplicationDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { userId: { required: false, type: () => String }, passportCountry: { required: true, type: () => String }, destinationCountry: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, passportNumber: { required: true, type: () => String }, nationality: { required: true, type: () => String }, email: { required: true, type: () => String, format: "email" }, arrivalDate: { required: true, type: () => Date }, departureDate: { required: true, type: () => Date }, accommodationDetails: { required: true, type: () => String }, purposeOfVisit: { required: true, enum: require("../../../libs/common/constants/constants").VisaPurpose }, passportPhotoFile: { required: false, type: () => Object }, passportCopyFile: { required: false, type: () => Object }, additionalDocumentFiles: { required: false, type: () => [Object] } };
    }
}
exports.VisaApplicationDto = VisaApplicationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '1234567890' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'NG' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "passportCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'KE' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "destinationCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Doe' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'A1234567' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "passportNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Nigerian' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "nationality", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'john.doe@example.com' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-07-01' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], VisaApplicationDto.prototype, "arrivalDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-07-15' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], VisaApplicationDto.prototype, "departureDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Serena Hotel, Nairobi' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "accommodationDetails", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Tourism' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VisaApplicationDto.prototype, "purposeOfVisit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], VisaApplicationDto.prototype, "passportPhotoFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], VisaApplicationDto.prototype, "passportCopyFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], VisaApplicationDto.prototype, "additionalDocumentFiles", void 0);
//# sourceMappingURL=visa-application.dto.js.map