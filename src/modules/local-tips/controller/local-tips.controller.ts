import {
  Controller,
  Get,
  Logger,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from 'src/libs/common';
import { countries } from 'src/libs/common/countries/countries';
import { Roles } from 'src/libs/common/decorator/roles.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { RolesGuard } from 'src/libs/common/guards/roles.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { LocalTipsService } from '../service/local-tips.service';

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
  const country = countries.find((c) => c.code === tips.countryCode);
  const field = await this.localTipsService.regenerateFieldIfInvalid(
    tips.countryCode,
    'safety',
    tips.safety,
    country?.name || tips.countryCode,
  );
  return BaseResponse.successResponse(
    field,
    'Safety advisory retrieved successfully.',
  );
}
@Get(':countryCode/customs')
async getCustoms(@Param('countryCode') countryCode: string) {
  const tips = await this.localTipsService.getByCountryCode(countryCode);
  const country = countries.find((c) => c.code === tips.countryCode);
  const field = await this.localTipsService.regenerateFieldIfInvalid(
    tips.countryCode,
    'customs',
    tips.customs,
    country?.name || tips.countryCode,
  );
  return BaseResponse.successResponse(
    field,
    'Customs information retrieved successfully.',
  );
}

@Get(':countryCode/comms')
async getComms(@Param('countryCode') countryCode: string) {
  const tips = await this.localTipsService.getByCountryCode(countryCode);
  const country = countries.find((c) => c.code === tips.countryCode);
  const field = await this.localTipsService.regenerateFieldIfInvalid(
    tips.countryCode,
    'communication',
    tips.communication,
    country?.name || tips.countryCode,
  );
  return BaseResponse.successResponse(
    field,
    'Communication details retrieved successfully.',
  );
}

@Get(':countryCode/food')
async getFood(@Param('countryCode') countryCode: string) {
  const tips = await this.localTipsService.getByCountryCode(countryCode);
  const country = countries.find((c) => c.code === tips.countryCode);
  const field = await this.localTipsService.regenerateFieldIfInvalid(
    tips.countryCode,
    'foodNotes',
    tips.foodNotes,
    country?.name || tips.countryCode,
  );
  return BaseResponse.successResponse(
    field,
    'Food tips retrieved successfully.',
  );
}

@Get(':countryCode/transport')
async getTransport(@Param('countryCode') countryCode: string) {
  const tips = await this.localTipsService.getByCountryCode(countryCode);
  const country = countries.find((c) => c.code === tips.countryCode);
  const field = await this.localTipsService.regenerateFieldIfInvalid(
    tips.countryCode,
    'transport',
    tips.transport,
    country?.name || tips.countryCode,
  );
  return BaseResponse.successResponse(
    field,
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
  const countryName = country?.name || tips.countryCode;

  const [safety, foodNotes, transport, communication, customs] = await Promise.all([
    this.localTipsService.regenerateFieldIfInvalid(
      tips.countryCode,
      'safety',
      tips.safety,
      countryName,
    ),
    this.localTipsService.regenerateFieldIfInvalid(
      tips.countryCode,
      'foodNotes',
      tips.foodNotes,
      countryName,
    ),
    this.localTipsService.regenerateFieldIfInvalid(
      tips.countryCode,
      'transport',
      tips.transport,
      countryName,
    ),
    this.localTipsService.regenerateFieldIfInvalid(
      tips.countryCode,
      'communication',
      tips.communication,
      countryName,
    ),
    this.localTipsService.regenerateFieldIfInvalid(
      tips.countryCode,
      'customs',
      tips.customs,
      countryName,
    ),
  ]);

  return BaseResponse.successResponse(
    {
      countryCode: tips.countryCode,
      countryName,
      flag: country?.emoji || '🌍',
      safety,
      foodNotes,
      transport,
      communication,
      customs,
    },
    'Structured travel guide retrieved successfully.',
  );
}

}
