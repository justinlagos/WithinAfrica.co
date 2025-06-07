import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { UserRole } from 'src/libs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { Roles } from 'src/libs/common/decorator/roles.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { RolesGuard } from 'src/libs/common/guards/roles.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { UpdateUserDto } from '../dto/update-user-dto';
import { User } from '../entity/user.entity';
import { AdminService } from '../services/admin.service';

@UseGuards(AuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller({
  path: 'admin',
  version: '1',
})
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('')
  async getAuthenticatedUser(@CurrentUser() user: User) {
    return await this.adminService.getAuthenticatedUser(user);
  }

  @Patch('')
  async updateUser(
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<Partial<User>>> {
    const data = await this.adminService.updateUser(updateUserDto, user);
    return BaseResponse.successResponse(data, 'User updated successfully');
  }

  @Get('stats')
  async getStats(): Promise<BaseResponse<any>> {
    const stats = await this.adminService.fetchStats();

    return BaseResponse.successResponse(stats, 'Stats fetched successfully');
  }
}
