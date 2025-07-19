import { Response } from 'express';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { UpdateNotificationPreferencesDto } from '../dto/update-notifications.dto';
import { UpdateUserDto } from '../dto/update-user-dto';
import { UserToolkitDto } from '../dto/user-toolkit.dto';
import { User } from '../entity/user.entity';
import { UserService } from '../services/user.service';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    getAuthenticatedUser(user: User): Promise<User>;
    updateUser(updateUserDto: UpdateUserDto, user: User): Promise<BaseResponse<Partial<User>>>;
    changePassword(updateUserDto: ChangePasswordDto, user: User): Promise<BaseResponse<Partial<User>>>;
    getDashboard(user: User): Promise<BaseResponse<any>>;
    getUserNotifications(user: User): Promise<BaseResponse<{
        emailNotificationsEnabled: boolean;
        travelAlertsEnabled: boolean;
        visaStatusUpdatesEnabled: boolean;
        travelTipsRecommendationsEnabled: boolean;
        promotionalOffersEnabled: boolean;
        newsletterEnabled: boolean;
    }>>;
    updateUserNotifications(updateNotificationPreferencesDto: UpdateNotificationPreferencesDto, user: User): Promise<BaseResponse<Partial<User>>>;
    getUserSavedToolkits(user: User): Promise<BaseResponse<import("../../toolkits/entity/saved-toolkits.entity").UserSavedToolkit[]>>;
    getUserSavedLocalTips(user: User): Promise<BaseResponse<string[]>>;
    createToolkit(user: User, dto: UserToolkitDto): Promise<BaseResponse<any>>;
    listToolkits(user: User): Promise<BaseResponse<any>>;
    getToolkit(user: User, id: string): Promise<BaseResponse<any>>;
    downloadToolkit(user: User, id: string, res: Response): Promise<void | Response<any, Record<string, any>>>;
    editToolkit(user: User, id: string, dto: UserToolkitDto): Promise<BaseResponse<any>>;
    removeToolkit(user: User, id: string): Promise<BaseResponse<null>>;
}
