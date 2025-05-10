import { Controller, Get, Query, Param, Logger } from '@nestjs/common';
import { OpenTripMapService } from '../service/opentripmap.service';
import { LocalTipsService } from '../service/local-tips.service';
import { CommunityTipService } from '../service/community-tip.service';
import { SafetyAdvisoryService } from '../service/safety-advisory.service';
import { CustomsInfoService } from '../service/customs-info.service';
import { CommsInfoService } from '../service/comms-info.service';
import { BaseResponse } from 'src/libs/core/base/base.response';

@Controller({
  path: 'local-tips',
  version: '1',
})
export class LocalTipsController {
  private readonly logger = new Logger(LocalTipsController.name);

  constructor(
    private readonly openTripService: OpenTripMapService,
    private readonly localTipsService: LocalTipsService,
    private readonly communityTipService: CommunityTipService,
    private readonly safetyService: SafetyAdvisoryService,
    private readonly customsService: CustomsInfoService,
    private readonly commsService: CommsInfoService,
  ) {}

  @Get('city-coordinates')
  async getCoordinates(@Query('name') name: string, @Query('country') country?: string) {
    this.logger.log(`[GET] /city-coordinates -> name=${name}, country=${country}`);
    const data = await this.openTripService.getCityCoordinates(name, country);
    this.logger.log(`[GET] /city-coordinates -> success`);
    return BaseResponse.successResponse(data, 'Coordinates retrieved successfully');
  }

  @Get('poi')
  async getNearbyPOIs(
    @Query('lat') lat: number,
    @Query('lon') lon: number,
    @Query('radius') radius = 2000,
    @Query('kinds') kinds = 'interesting_places',
    @Query('limit') limit = 50,
  ) {
    this.logger.log(`[GET] /poi -> lat=${lat}, lon=${lon}, kinds=${kinds}`);
    const data = await this.openTripService.getNearbyPOIs(lat, lon, radius, kinds, limit);
    this.logger.log(`[GET] /poi -> fetched ${data?.length || 0} results`);
    return BaseResponse.successResponse(data, 'POIs retrieved successfully');
  }

  @Get('poi/:xid')
  async getPlaceDetail(@Param('xid') xid: string) {
    this.logger.log(`[GET] /poi/${xid} -> started`);
    const data = await this.openTripService.getPlaceDetails(xid);
    this.logger.log(`[GET] /poi/${xid} -> success`);
    return BaseResponse.successResponse(data, 'Place details fetched successfully');
  }

  @Get(':countryCode/overview')
  async getOverview(
    @Param('countryCode') countryCode: string,
    @Query('lat') lat: number,
    @Query('lon') lon: number,
    @Query('radius') radius = 2000,
  ) {
    this.logger.log(`[GET] /${countryCode}/overview -> lat=${lat}, lon=${lon}`);
    const [localTips, foodPlaces, communityTips] = await Promise.all([
      this.localTipsService.getByCountryCode(countryCode),
      this.openTripService.getNearbyPOIs(lat, lon, radius, 'foods', 20),
      this.communityTipService.getTipsByCountry(countryCode),
    ]);

    const response = {
      country: countryCode,
      ...localTips,
      foodPlaces,
      communityTips,
    };

    this.logger.log(`[GET] /${countryCode}/overview -> completed`);
    return BaseResponse.successResponse(response, 'Local travel overview fetched successfully');
  }

  @Get(':countryCode/safety')
  async getSafety(@Param('countryCode') countryCode: string) {
    this.logger.log(`[GET] /${countryCode}/safety`);
    const safety = await this.safetyService.getSafetyRating(countryCode);
    this.logger.log(`[GET] /${countryCode}/safety -> completed`);
    return BaseResponse.successResponse({ safety }, 'Safety advisory fetched');
  }

  @Get(':countryCode/customs')
  async getCustoms(@Param('countryCode') countryCode: string) {
    this.logger.log(`[GET] /${countryCode}/customs`);
    const customs = await this.customsService.getCustomsExtract(countryCode);
    this.logger.log(`[GET] /${countryCode}/customs -> completed`);
    return BaseResponse.successResponse({ customs }, 'Customs & etiquette fetched');
  }

  @Get(':countryCode/comms')
  async getComms(@Param('countryCode') countryCode: string) {
    this.logger.log(`[GET] /${countryCode}/comms`);
    const comms = await this.commsService.getCommsInfo(countryCode);
    this.logger.log(`[GET] /${countryCode}/comms -> completed`);
    return BaseResponse.successResponse({ comms }, 'SIM & communication info fetched');
  }

  @Get(':countryCode/tips')
  async getCommunityTips(@Param('countryCode') countryCode: string) {
    this.logger.log(`[GET] /${countryCode}/tips`);
    const tips = await this.communityTipService.getTipsByCountry(countryCode);
    this.logger.log(`[GET] /${countryCode}/tips -> ${tips.length} tip(s) found`);
    return BaseResponse.successResponse(tips, 'Community tips fetched');
  }
}
