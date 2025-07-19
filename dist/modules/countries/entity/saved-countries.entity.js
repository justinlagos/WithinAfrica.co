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
exports.SavedCountry = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const user_entity_1 = require("../../auth/entity/user.entity");
const typeorm_1 = require("typeorm");
let SavedCountry = class SavedCountry extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { countryName: { required: true, type: () => String }, countryCode: { required: true, type: () => String }, region: { required: true, type: () => String }, flagUrl: { required: true, type: () => String }, description: { required: true, type: () => String }, metadata: { required: true, type: () => Object }, savedAt: { required: true, type: () => Date }, user: { required: true, type: () => require("../../auth/entity/user.entity").User }, userId: { required: true, type: () => String } };
    }
};
exports.SavedCountry = SavedCountry;
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar' }),
    __metadata("design:type", String)
], SavedCountry.prototype, "countryName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar' }),
    __metadata("design:type", String)
], SavedCountry.prototype, "countryCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], SavedCountry.prototype, "region", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], SavedCountry.prototype, "flagUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], SavedCountry.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], SavedCountry.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], SavedCountry.prototype, "savedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.savedCountries, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", user_entity_1.User)
], SavedCountry.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], SavedCountry.prototype, "userId", void 0);
exports.SavedCountry = SavedCountry = __decorate([
    (0, typeorm_1.Entity)('saved_country')
], SavedCountry);
//# sourceMappingURL=saved-countries.entity.js.map