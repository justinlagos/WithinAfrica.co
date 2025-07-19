import { User } from 'src/modules/auth/entity/user.entity';
import { CreateCommunityTipDto } from '../dto/create-community-tips-dto';
import { CommunityTips } from '../entity/community-tips.entity';
import { CommunityTipsRepository } from '../repository/community-tips-repository';
export declare class CommunityTipService {
    private readonly tipRepository;
    private logger;
    constructor(tipRepository: CommunityTipsRepository);
    create(entity: CommunityTips): Promise<CommunityTips>;
    findAll(): Promise<CommunityTips[]>;
    update(id: string, entity: Partial<CommunityTips>): Promise<CommunityTips>;
    delete(id: string): Promise<void>;
    findById(id: string): Promise<CommunityTips | null>;
    shareTip(dto: CreateCommunityTipDto, user: User): Promise<CommunityTips>;
    getAllTips(country?: string): Promise<CommunityTips[]>;
    vote(id: string, voteType: 'upvote' | 'downvote', user: User): Promise<CommunityTips>;
    deleteTipByUser(tipId: string, user: User): Promise<void>;
}
