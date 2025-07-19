import { BaseResponse } from 'src/libs/core/base/base.response';
import { UpdateUserDto } from '../dto/update-user-dto';
import { User } from '../entity/user.entity';
import { AdminService } from '../services/admin.service';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getAuthenticatedUser(user: User): Promise<any>;
    updateUser(updateUserDto: UpdateUserDto, user: User): Promise<BaseResponse<Partial<User>>>;
    getStats(): Promise<BaseResponse<any>>;
}
