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
exports.PricelineHotelContractDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class PricelineHotelContractDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { ppn_bundle: { required: true, type: () => String }, currency: { required: false, type: () => String }, client_ip: { required: false, type: () => String }, client_user_agent: { required: false, type: () => String }, sid: { required: false, type: () => String } };
    }
}
exports.PricelineHotelContractDto = PricelineHotelContractDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PricelineHotelContractDto.prototype, "ppn_bundle", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PricelineHotelContractDto.prototype, "currency", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PricelineHotelContractDto.prototype, "client_ip", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PricelineHotelContractDto.prototype, "client_user_agent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PricelineHotelContractDto.prototype, "sid", void 0);
//# sourceMappingURL=priceline-hotel-contract.dto.js.map