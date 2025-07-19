import { EntityManager } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { CommunityTips } from '../entity/community-tips.entity';
import { User } from 'src/modules/auth/entity/user.entity';
export declare class CommunityTipsRepository extends BaseRepository<CommunityTips> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findById(id: string): Promise<CommunityTips | null>;
    findByCountry(country: string): Promise<CommunityTips[]>;
    findOneAndUpdateById(id: string, entity: Partial<CommunityTips>): Promise<CommunityTips>;
    deleteById(id: string): Promise<{
        status: boolean;
    }>;
    vote(id: string, voteType: 'upvote' | 'downvote'): Promise<CommunityTips>;
    recordVote(tipId: string, user: User, voteType: 'upvote' | 'downvote'): Promise<CommunityTips>;
}
