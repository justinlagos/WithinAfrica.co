import {
  Controller,
  Get,
  Param,
  Query,
  Logger,
  UseGuards,
} from '@nestjs/common';
import { LocalTipsService } from '../service/local-tips.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { RolesGuard } from 'src/libs/common/guards/roles.guard';
import { Roles } from 'src/libs/common/decorator/roles.decorator';
import { UserRole } from 'src/libs/common';
import { countries } from 'src/libs/common/countries/countries';

@Controller({
  path: 'local-tips',
  version: '1',
})
export class LocalTipsController {
  private readonly logger = new Logger(LocalTipsController.name);

  constructor(private readonly localTipsService: LocalTipsService) {}

  @Get(':countryCode/safety')
  async getSafety(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse(
      tips.safety,
      'Safety advisory retrieved successfully.',
    );
  }

  @Get(':countryCode/customs')
  async getCustoms(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse(
      tips.customs,
      'Customs information retrieved successfully.',
    );
  }

  @Get(':countryCode/comms')
  async getComms(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse(
      tips.communication,
      'Communication details retrieved successfully.',
    );
  }

  @Get(':countryCode/food')
  async getFood(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse(
      tips.foodNotes,
      'Food tips retrieved successfully.',
    );
  }

  @Get(':countryCode/transport')
  async getTransport(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse(
      tips.transport,
      'Transport tips retrieved successfully.',
    );
  }

  @Get(':countryCode/overview')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async getFullOverview(
    @Param('countryCode') countryCode: string,
    @Query('forceRefresh') forceRefresh: string,
  ) {
    const tips = await this.localTipsService.getByCountryCode(
      countryCode,
      forceRefresh === 'true',
    );
    return BaseResponse.successResponse(
      tips,
      'Full local travel guide fetched',
    );
  }

  @Get(':countryCode/overview/structured')
  async getStructuredOverview(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    const country = countries.find((c) => c.code === tips.countryCode);

    return BaseResponse.successResponse(
      {
        countryCode: tips.countryCode,
        countryName: country?.name || tips.countryCode,
        flag: country?.emoji || '🌍',
        safety: tips.safety,
        foodNotes: tips.foodNotes,
        transport: tips.transport,
        communication: tips.communication,
        customs: tips.customs,
      },
      'Structured travel guide retrieved successfully.',
    );
  }
}
