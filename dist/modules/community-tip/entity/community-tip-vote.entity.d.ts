import { User } from 'src/modules/auth/entity/user.entity';
import { CommunityTips } from './community-tips.entity';
export declare class CommunityTipVote {
    id: string;
    user: User;
    tip: CommunityTips;
    voteType: 'upvote' | 'downvote';
}
