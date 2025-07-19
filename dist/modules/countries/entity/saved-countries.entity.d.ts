import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { User } from 'src/modules/auth/entity/user.entity';
export declare class SavedCountry extends BaseEntity {
    countryName: string;
    countryCode: string;
    region: string;
    flagUrl: string;
    description: string;
    metadata: Record<string, any>;
    savedAt: Date;
    user: User;
    userId: string;
}
