import { BaseResponse } from 'src/libs/core/base/base.response';
import { User } from 'src/modules/auth/entity/user.entity';
import { CreateCommunityTipDto } from '../dto/create-community-tips-dto';
import { VoteorDownvoteCommunityTipsDto } from '../dto/vote-downvote-community-tips';
import { CommunityTipService } from '../service/community-tips-service';
export declare class CommunityTipController {
    private readonly service;
    constructor(service: CommunityTipService);
    share(dto: CreateCommunityTipDto, user: User): Promise<BaseResponse<import("../entity/community-tips.entity").CommunityTips>>;
    getAllTips(country?: string): Promise<BaseResponse<import("../entity/community-tips.entity").CommunityTips[]>>;
    vote(tipId: string, dto: VoteorDownvoteCommunityTipsDto, user: User): Promise<BaseResponse<import("../entity/community-tips.entity").CommunityTips>>;
    deleteTip(tipId: string, user: User): Promise<void>;
}
