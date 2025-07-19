import { User } from '../../auth/entity/user.entity';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { CountryToolkit } from './toolkit.entity';
export declare class UserSavedToolkit extends BaseEntity {
    country: string;
    savedAt: Date;
    user: User;
    userId: string;
    toolkit: CountryToolkit;
    toolkitId: string;
}
