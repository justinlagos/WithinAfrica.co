import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { User } from '../../auth/entity/user.entity';
export declare enum ToolkitType {
    CHECKLIST = "Check List",
    TRAVEL_GUIDE = "Travel Guide",
    MAPS = "Maps",
    LOCAL_TIPS = "Local Tips",
    LANGUAGE_GUIDE = "Language Guide"
}
export declare class UserToolkit extends BaseEntity {
    title: string;
    type: ToolkitType;
    description: string;
    downloadUrl?: string;
    user: User;
    userId: string;
}
