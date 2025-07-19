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
exports.CommunityTipVote = void 0;
const openapi = require("@nestjs/swagger");
const user_entity_1 = require("../../auth/entity/user.entity");
const typeorm_1 = require("typeorm");
const community_tips_entity_1 = require("./community-tips.entity");
let CommunityTipVote = class CommunityTipVote {
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, user: { required: true, type: () => require("../../auth/entity/user.entity").User }, tip: { required: true, type: () => require("./community-tips.entity").CommunityTips }, voteType: { required: true, type: () => Object } };
    }
};
exports.CommunityTipVote = CommunityTipVote;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], CommunityTipVote.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { eager: true }),
    __metadata("design:type", user_entity_1.User)
], CommunityTipVote.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => community_tips_entity_1.CommunityTips, (tip) => tip.id, { onDelete: 'CASCADE' }),
    __metadata("design:type", community_tips_entity_1.CommunityTips)
], CommunityTipVote.prototype, "tip", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ['upvote', 'downvote'] }),
    __metadata("design:type", String)
], CommunityTipVote.prototype, "voteType", void 0);
exports.CommunityTipVote = CommunityTipVote = __decorate([
    (0, typeorm_1.Entity)('community_tip_votes'),
    (0, typeorm_1.Unique)(['user', 'tip'])
], CommunityTipVote);
//# sourceMappingURL=community-tip-vote.entity.js.map