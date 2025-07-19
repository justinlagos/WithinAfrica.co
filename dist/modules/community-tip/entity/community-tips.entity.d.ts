import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { User } from 'src/modules/auth/entity/user.entity';
export declare class CommunityTips extends BaseEntity {
    country: string;
    countryCode: string;
    content: string;
    title: string;
    category: string;
    tags: string[];
    author: User;
    upvotes: number;
    downvotes: number;
}
