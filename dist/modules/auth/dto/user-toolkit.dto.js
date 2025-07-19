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
exports.UserToolkitDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const user_toolkit_entity_1 = require("../../toolkits/entity/user-toolkit.entity");
const class_validator_1 = require("class-validator");
class UserToolkitDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, title: { required: true, type: () => String }, type: { required: true, enum: require("../../toolkits/entity/user-toolkit.entity").ToolkitType }, description: { required: true, type: () => String }, downloadUrl: { required: false, type: () => String, format: "uri" } };
    }
}
exports.UserToolkitDto = UserToolkitDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Title', required: true }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UserToolkitDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Title', required: true }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserToolkitDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: user_toolkit_entity_1.ToolkitType, required: true }),
    (0, class_validator_1.IsEnum)(user_toolkit_entity_1.ToolkitType),
    __metadata("design:type", String)
], UserToolkitDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
        required: true,
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserToolkitDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)(),
    __metadata("design:type", String)
], UserToolkitDto.prototype, "downloadUrl", void 0);
//# sourceMappingURL=user-toolkit.dto.js.map