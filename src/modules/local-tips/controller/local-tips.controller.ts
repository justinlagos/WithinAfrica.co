// src/modules/local-tips/controller/local-tips.controller.ts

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
    return BaseResponse.successResponse({ safety: tips.safety }, 'Safety advisory fetched');
  }

  @Get(':countryCode/customs')
  async getCustoms(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse({ customs: tips.customs }, 'Customs info fetched');
  }

  @Get(':countryCode/comms')
  async getComms(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse({ communication: tips.communication }, 'Communication info fetched');
  }

  @Get(':countryCode/food')
  async getFood(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse({ foodNotes: tips.foodNotes }, 'Local food tips fetched');
  }

  @Get(':countryCode/transport')
  async getTransport(@Param('countryCode') countryCode: string) {
    const tips = await this.localTipsService.getByCountryCode(countryCode);
    return BaseResponse.successResponse({ transport: tips.transport }, 'Transport tips fetched');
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
    return BaseResponse.successResponse(tips, 'Full local travel guide fetched');
  }
}
