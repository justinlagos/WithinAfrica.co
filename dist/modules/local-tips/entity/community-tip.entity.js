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
exports.CommunityTip = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
let CommunityTip = class CommunityTip {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, countryCode: { required: true, type: () => String }, topic: { required: true, type: () => Object }, content: { required: true, type: () => String }, submittedBy: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, isVerified: { required: true, type: () => Boolean } };
    }
};
exports.CommunityTip = CommunityTip;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], CommunityTip.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CommunityTip.prototype, "countryCode", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CommunityTip.prototype, "topic", void 0);
__decorate([
    (0, typeorm_1.Column)('text'),
    __metadata("design:type", String)
], CommunityTip.prototype, "content", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CommunityTip.prototype, "submittedBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], CommunityTip.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], CommunityTip.prototype, "isVerified", void 0);
exports.CommunityTip = CommunityTip = __decorate([
    (0, typeorm_1.Entity)()
], CommunityTip);
//# sourceMappingURL=community-tip.entity.js.map