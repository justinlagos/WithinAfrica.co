import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { UserService } from '../services/user.service';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { User } from '../entity/user.entity';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { UpdateUserDto } from '../dto/update-user-dto';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { UpdateNotificationPreferencesDto } from '../dto/update-notifications.dto';

@Controller({
  path: 'user',
  version: '1',
})
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard)
  @Get('')
  async getAuthenticatedUser(@CurrentUser() user: User) {
    return await this.userService.getAuthenticatedUser(user);
  }

  @UseGuards(AuthGuard)
  @Patch('')
  async updateUser(
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<Partial<User>>> {
    const data = await this.userService.updateUser(updateUserDto, user);
    return BaseResponse.successResponse(data, 'User updated successfully');
  }

  @UseGuards(AuthGuard)
  @Patch('change-password')
  async changePassword(
    @Body() updateUserDto: ChangePasswordDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<Partial<User>>> {
    const data = await this.userService.changePassword(updateUserDto, user);
    return BaseResponse.successResponse(data, 'Password updated successfully');
  }

  @UseGuards(AuthGuard)
  @Get('dashboard')
  async getDashboard(@CurrentUser() user: User): Promise<BaseResponse<any>> {
    const data = await this.userService.getDashboard(user);
    return BaseResponse.successResponse(
      data,
      'Dashboard data retrieved successfully',
    );
  }

  @Get('notifications-preferences')
  @UseGuards(AuthGuard)
  async getUserNotifications(@CurrentUser() user: User) {
    const notifications =
      await this.userService.getUserNotificationsPreferences(user);
    return BaseResponse.successResponse(
      notifications,
      'Notifications retrieved successfully',
    );
  }
  @Patch('notifications-preferences')
  @UseGuards(AuthGuard)
  async updateUserNotifications(
    @Body() updateNotificationPreferencesDto: UpdateNotificationPreferencesDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<Partial<User>>> {
    const data = await this.userService.updateUserNotificationsPreferences(
      updateNotificationPreferencesDto,
      user,
    );
    return BaseResponse.successResponse(
      data,
      'User notifications updated successfully',
    );
  }
  //get user saved toolkits and local tips
  @Get('saved-toolkits')
  @UseGuards(AuthGuard)
  async getUserSavedToolkits(@CurrentUser() user: User) {
    const data = await this.userService.getUserSavedToolkits(user);
    return BaseResponse.successResponse(
      data,
      'User saved toolkits retrieved successfully',
    );
  }

  @Get('saved-local-tips')
  @UseGuards(AuthGuard)
  async getUserSavedLocalTips(@CurrentUser() user: User) {
    const data = await this.userService.getUserSavedLocalTips(user);
    return BaseResponse.successResponse(
      data,
      'User saved local tips retrieved successfully',
    );
  }
}
