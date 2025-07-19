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
var CommunityTipService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunityTipService = void 0;
const common_1 = require("@nestjs/common");
const util_1 = require("../../../libs/common/helpers/util");
const typeorm_1 = require("typeorm");
const community_tips_repository_1 = require("../repository/community-tips-repository");
let CommunityTipService = CommunityTipService_1 = class CommunityTipService {
    constructor(tipRepository) {
        this.tipRepository = tipRepository;
        this.logger = new common_1.Logger(CommunityTipService_1.name);
    }
    async create(entity) {
        try {
            const tip = this.tipRepository.create(entity);
            return await this.tipRepository.save(tip);
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findAll() {
        try {
            return await this.tipRepository.findAll();
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async update(id, entity) {
        try {
            await this.tipRepository.findOneAndUpdate({ id }, entity);
            return await this.findById(id.toString());
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async delete(id) {
        try {
            await this.tipRepository.delete({ id });
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findById(id) {
        try {
            return await this.tipRepository.findById(id);
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
            return null;
        }
    }
    async shareTip(dto, user) {
        try {
            const tip = this.tipRepository.create({
                ...dto,
                author: user,
                upvotes: 0,
                downvotes: 0,
            });
            return await this.create(tip);
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getAllTips(country) {
        try {
            if (country) {
                return await this.tipRepository.findAll({
                    where: { country: (0, typeorm_1.ILike)(country) },
                    order: { createdAt: 'DESC' },
                });
            }
            return await this.tipRepository.findAll({
                order: { createdAt: 'DESC' },
            });
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
            return [];
        }
    }
    async vote(id, voteType, user) {
        return this.tipRepository.recordVote(id, user, voteType);
    }
    async deleteTipByUser(tipId, user) {
        const tip = await this.tipRepository.findById(tipId);
        if (!tip)
            throw new common_1.NotFoundException('Tip not found');
        if (tip.author?.id !== user.id) {
            throw new common_1.ForbiddenException('You are not allowed to delete this tip');
        }
        await this.tipRepository.deleteById(tipId);
    }
};
exports.CommunityTipService = CommunityTipService;
exports.CommunityTipService = CommunityTipService = CommunityTipService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [community_tips_repository_1.CommunityTipsRepository])
], CommunityTipService);
//# sourceMappingURL=community-tips-service.js.map