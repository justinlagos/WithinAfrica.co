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
exports.CountryToolkit = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
let CountryToolkit = class CountryToolkit extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { sections: { required: true, type: () => [Object] }, country: { required: true, type: () => String }, countryCode: { required: true, type: () => String }, lastRefreshed: { required: true, type: () => Date }, expiresAt: { required: true, type: () => Date }, isActive: { required: true, type: () => Boolean } };
    }
};
exports.CountryToolkit = CountryToolkit;
__decorate([
    (0, typeorm_1.Column)('json'),
    __metadata("design:type", Array)
], CountryToolkit.prototype, "sections", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CountryToolkit.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CountryToolkit.prototype, "countryCode", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], CountryToolkit.prototype, "lastRefreshed", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], CountryToolkit.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], CountryToolkit.prototype, "isActive", void 0);
exports.CountryToolkit = CountryToolkit = __decorate([
    (0, typeorm_1.Entity)('country_toolkits')
], CountryToolkit);
//# sourceMappingURL=toolkit.entity.js.map