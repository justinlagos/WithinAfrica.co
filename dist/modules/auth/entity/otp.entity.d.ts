import { User } from './user.entity';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { OtpType } from 'src/libs/common/constants/constants';
export declare class Otp extends BaseEntity {
    code: string;
    type: OtpType;
    expiresAt: Date;
    user: User;
}
