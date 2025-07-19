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
exports.LocalTips = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
let LocalTips = class LocalTips extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { countryCode: { required: true, type: () => String }, safety: { required: true, type: () => Object }, transport: { required: true, type: () => Object }, communication: { required: true, type: () => Object }, customs: { required: true, type: () => Object }, foodNotes: { required: true, type: () => Object } };
    }
};
exports.LocalTips = LocalTips;
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], LocalTips.prototype, "countryCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], LocalTips.prototype, "safety", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], LocalTips.prototype, "transport", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], LocalTips.prototype, "communication", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], LocalTips.prototype, "customs", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], LocalTips.prototype, "foodNotes", void 0);
exports.LocalTips = LocalTips = __decorate([
    (0, typeorm_1.Entity)('local_tips')
], LocalTips);
//# sourceMappingURL=local-tips.entity.js.map