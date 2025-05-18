import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { UpdateUserDto } from '../dto/update-user-dto';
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
  async getDashboard(
    @CurrentUser() user: User,
  ): Promise<BaseResponse<Partial<User>>> {
    const data = await this.userService.getDashboard(user);
    return BaseResponse.successResponse(
      data,
      'Dashboard data retrieved successfully',
    );
  }

  // //save country as favourites
  // @UseGuards(AuthGuard)
  // @Post('favourite-country')
  // async saveCountryAsFavourites(
  //   @Body() updateUserDto: UpdateUserDto,
  //   @CurrentUser() user: User,
  // ): Promise<BaseResponse<Partial<User>>> {
  //   const data = await this.userService.saveCountryAsFavourites(
  //     updateUserDto,
  //     user,
  //   );
  //   return BaseResponse.successResponse(
  //     data,
  //     'Country saved as favourite successfully',
  //   );
  // }

  // //get all favourite countries MAKE IT PAGINATED
  // @UseGuards(AuthGuard)
  // @Get('favourite-country')
  // async getAllFavouriteCountries(
  //   @CurrentUser() user: User,
  // ): Promise<BaseResponse<Partial<User>>> {
  //   const data = await this.userService.getAllFavouriteCountries(user);
  //   return BaseResponse.successResponse(
  //     data,
  //     'Favourite countries retrieved successfully',
  //   );
  // }

  // //remove country from favourites
  // @UseGuards(AuthGuard)
  // @Post('remove-favourite-country')
  // async removeCountryFromFavourites(
  //   @Body() updateUserDto: UpdateUserDto,
  //   @CurrentUser() user: User,
  // ): Promise<BaseResponse<Partial<User>>> {
  //   const data = await this.userService.removeCountryFromFavourites(
  //     updateUserDto,
  //     user,
  //   );
  //   return BaseResponse.successResponse(
  //     data,
  //     'Country removed from favourites successfully',
  //   );
  // }

  // //USER DASHBOARD should have number of visa applications, flights booked, number of favourite countries, number of travel interests, number of saved countries, number of saved cities, number of saved hotels, number of saved flights, number of saved visa applications
  // @UseGuards(AuthGuard)
}
