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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunityTipsRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const base_repository_1 = require("../../../libs/core/base/base.repository");
const community_tips_entity_1 = require("../entity/community-tips.entity");
const community_tip_vote_entity_1 = require("../entity/community-tip-vote.entity");
let CommunityTipsRepository = class CommunityTipsRepository extends base_repository_1.BaseRepository {
    constructor(entityManager) {
        super(entityManager.getRepository(community_tips_entity_1.CommunityTips));
        this.entityManager = entityManager;
    }
    async findById(id) {
        return this.findOne({ where: { id } });
    }
    async findByCountry(country) {
        return this.findAll({
            where: { country },
            order: { createdAt: 'DESC' },
        });
    }
    async findOneAndUpdateById(id, entity) {
        return this.findOneAndUpdate({ id }, entity);
    }
    async deleteById(id) {
        return this.delete({ id });
    }
    async vote(id, voteType) {
        const tip = await this.findById(id);
        if (!tip)
            throw new Error('Tip not found');
        if (voteType === 'upvote')
            tip.upvotes += 1;
        else
            tip.downvotes += 1;
        return await this.save(tip);
    }
    async recordVote(tipId, user, voteType) {
        const tip = await this.findById(tipId);
        if (!tip)
            throw new common_1.NotFoundException('Tip not found');
        const voteRepo = this.entityManager.getRepository(community_tip_vote_entity_1.CommunityTipVote);
        const existing = await voteRepo.findOne({
            where: {
                tip: { id: tipId },
                user: { id: user.id },
            },
        });
        if (existing) {
            if (existing.voteType === voteType) {
                throw new common_1.ForbiddenException('You have already voted');
            }
            if (existing.voteType === 'upvote')
                tip.upvotes -= 1;
            else
                tip.downvotes -= 1;
            existing.voteType = voteType;
            await voteRepo.save(existing);
        }
        else {
            const vote = voteRepo.create({ tip, user, voteType });
            await voteRepo.save(vote);
        }
        if (voteType === 'upvote')
            tip.upvotes += 1;
        else
            tip.downvotes += 1;
        return this.save(tip);
    }
};
exports.CommunityTipsRepository = CommunityTipsRepository;
exports.CommunityTipsRepository = CommunityTipsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], CommunityTipsRepository);
//# sourceMappingURL=community-tips-repository.js.map