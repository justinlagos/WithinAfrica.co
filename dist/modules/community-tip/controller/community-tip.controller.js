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
exports.CommunityTipController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../libs/common/decorator/current.user.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const base_response_1 = require("../../../libs/core/base/base.response");
const user_entity_1 = require("../../auth/entity/user.entity");
const create_community_tips_dto_1 = require("../dto/create-community-tips-dto");
const vote_downvote_community_tips_1 = require("../dto/vote-downvote-community-tips");
const community_tips_service_1 = require("../service/community-tips-service");
let CommunityTipController = class CommunityTipController {
    constructor(service) {
        this.service = service;
    }
    async share(dto, user) {
        const tip = await this.service.shareTip(dto, user);
        return base_response_1.BaseResponse.successResponse(tip, 'Tip shared successfully');
    }
    async getAllTips(country) {
        const tips = await this.service.getAllTips(country);
        console.log('Fetched tips:', tips);
        return base_response_1.BaseResponse.successResponse(tips, 'Tips retrieved successfully');
    }
    async vote(tipId, dto, user) {
        const updated = await this.service.vote(tipId, dto.voteType, user);
        return base_response_1.BaseResponse.successResponse(updated, 'Vote recorded');
    }
    async deleteTip(tipId, user) {
        await this.service.deleteTipByUser(tipId, user);
        return;
    }
};
exports.CommunityTipController = CommunityTipController;
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)('share'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_community_tips_dto_1.CreateCommunityTipDto, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], CommunityTipController.prototype, "share", null);
__decorate([
    (0, common_1.Get)('all'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('country')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CommunityTipController.prototype, "getAllTips", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Post)('vote/:id'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, vote_downvote_community_tips_1.VoteorDownvoteCommunityTipsDto,
        user_entity_1.User]),
    __metadata("design:returntype", Promise)
], CommunityTipController.prototype, "vote", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    (0, common_1.Delete)('delete/:id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, user_entity_1.User]),
    __metadata("design:returntype", Promise)
], CommunityTipController.prototype, "deleteTip", null);
exports.CommunityTipController = CommunityTipController = __decorate([
    (0, common_1.Controller)({
        path: 'community-tips',
        version: '1',
    }),
    __metadata("design:paramtypes", [community_tips_service_1.CommunityTipService])
], CommunityTipController);
//# sourceMappingURL=community-tip.controller.js.map