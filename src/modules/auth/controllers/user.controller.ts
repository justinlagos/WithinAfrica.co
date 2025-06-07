import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { UpdateNotificationPreferencesDto } from '../dto/update-notifications.dto';
import { UpdateUserDto } from '../dto/update-user-dto';
import { UserToolkitDto } from '../dto/user-toolkit.dto';
import { User } from '../entity/user.entity';
import { UserService } from '../services/user.service';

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

  @UseGuards(AuthGuard)
  @Post('toolkits')
  async createToolkit(
    @CurrentUser() user: User,
    @Body() dto: UserToolkitDto,
  ): Promise<BaseResponse<any>> {
    const tk = await this.userService.createToolkit(user, dto);
    return BaseResponse.successResponse(tk, 'Toolkit created');
  }

  @UseGuards(AuthGuard)
  @Get('toolkits')
  async listToolkits(@CurrentUser() user: User): Promise<BaseResponse<any>> {
    const list = await this.userService.listToolkits(user);
    return BaseResponse.successResponse(list, 'All toolkits fetched');
  }

  @UseGuards(AuthGuard)
  @Get('toolkits/:id')
  async getToolkit(
    @CurrentUser() user: User,
    @Param('id') id: string,
  ): Promise<BaseResponse<any>> {
    const tk = await this.userService.getToolkit(user, id);
    return BaseResponse.successResponse(tk, 'Toolkit details');
  }

  @UseGuards(AuthGuard)
  @Get('toolkits/:id/download')
  async downloadToolkit(
    @CurrentUser() user: User,
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const url = await this.userService.getDownloadUrl(user, id);
    if (!url) return res.status(204).send();
    return res.redirect(url);
  }

  @UseGuards(AuthGuard)
  @Patch('toolkits/:id')
  async editToolkit(
    @CurrentUser() user: User,
    @Param('id') id: string,
    @Body() dto: UserToolkitDto,
  ): Promise<BaseResponse<any>> {
    const updated = await this.userService.updateToolkit(user, id, dto);
    return BaseResponse.successResponse(updated, 'Toolkit updated');
  }

  @UseGuards(AuthGuard)
  @Delete('toolkits/:id')
  async removeToolkit(
    @CurrentUser() user: User,
    @Param('id') id: string,
  ): Promise<BaseResponse<null>> {
    await this.userService.deleteToolkit(user, id);
    return BaseResponse.successResponse(null, 'Toolkit deleted');
  }
}
