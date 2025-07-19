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
exports.CommunityTips = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const user_entity_1 = require("../../auth/entity/user.entity");
const typeorm_1 = require("typeorm");
let CommunityTips = class CommunityTips extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { country: { required: true, type: () => String }, countryCode: { required: true, type: () => String }, content: { required: true, type: () => String }, title: { required: true, type: () => String }, category: { required: true, type: () => String }, tags: { required: true, type: () => [String] }, author: { required: true, type: () => require("../../auth/entity/user.entity").User }, upvotes: { required: true, type: () => Number }, downvotes: { required: true, type: () => Number } };
    }
};
exports.CommunityTips = CommunityTips;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CommunityTips.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], CommunityTips.prototype, "countryCode", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CommunityTips.prototype, "content", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CommunityTips.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CommunityTips.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)('simple-array', { nullable: true }),
    __metadata("design:type", Array)
], CommunityTips.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.tips, { eager: true }),
    __metadata("design:type", user_entity_1.User)
], CommunityTips.prototype, "author", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], CommunityTips.prototype, "upvotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], CommunityTips.prototype, "downvotes", void 0);
exports.CommunityTips = CommunityTips = __decorate([
    (0, typeorm_1.Entity)('community_tips')
], CommunityTips);
//# sourceMappingURL=community-tips.entity.js.map