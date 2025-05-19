import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { User } from 'src/modules/auth/entity/user.entity';
import { SavedCountryService } from '../service/savedCountry.service';
import { SaveCountryDto } from '../dto/save-country-dto';

@Controller({
  path: 'saved-countries',
  version: '1',
})
export class SavedCountryController {
  constructor(private readonly savedCountryService: SavedCountryService) {}

  @UseGuards(AuthGuard)
  @Post('')
  @HttpCode(200)
  async saveCountry(
    @Body() saveCountryDto: SaveCountryDto,
    @CurrentUser() user: User,
  ) {
    const data = await this.savedCountryService.saveCountry(
      saveCountryDto,
      user,
    );
    return BaseResponse.successResponse(data, 'Country saved successfully');
  }

  @UseGuards(AuthGuard)
  @Get('')
  @HttpCode(200)
  async getUserSavedCountries(@CurrentUser() user: User) {
    const data = await this.savedCountryService.getUserSavedCountries(user);
    return BaseResponse.successResponse(
      data,
      'Saved countries retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Get(':countryCode')
  async getSavedCountryDetails(
    @Param('countryCode') countryCode: string,
    @CurrentUser() user: User,
  ) {
    const data = await this.savedCountryService.getSavedCountryDetails(
      countryCode,
      user,
    );
    return BaseResponse.successResponse(
      data,
      'Saved country details retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Get(':countryCode/check')
  async checkIfCountryIsSaved(
    @Param('countryCode') countryCode: string,
    @CurrentUser() user: User,
  ) {
    const data = await this.savedCountryService.checkIfCountryIsSaved(
      countryCode,
      user,
    );
    return BaseResponse.successResponse(
      data,
      'Country save status retrieved successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Delete(':countryCode')
  async removeSavedCountry(
    @Param('countryCode') countryCode: string,
    @CurrentUser() user: User,
  ) {
    const data = await this.savedCountryService.removeSavedCountry(
      countryCode,
      user,
    );
    return BaseResponse.successResponse(data, 'Country removed successfully');
  }
}
