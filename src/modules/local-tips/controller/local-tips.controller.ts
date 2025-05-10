// src/modules/local-tips/controller/local-tips.controller.ts

import { Controller, Get, Query, Param } from '@nestjs/common';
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
  constructor(
    private readonly openTripService: OpenTripMapService,
    private readonly localTipsService: LocalTipsService,
    private readonly communityTipService: CommunityTipService,
    private readonly safetyService: SafetyAdvisoryService,
    private readonly customsService: CustomsInfoService,
    private readonly commsService: CommsInfoService,
  ) {}

  @Get('city-coordinates')
  async getCoordinates(
    @Query('name') name: string,
    @Query('country') country?: string,
  ) {
    const data = await this.openTripService.getCityCoordinates(name, country);
    return BaseResponse.successResponse(
      data,
      'Coordinates retrieved successfully',
    );
  }

  @Get('poi')
  async getNearbyPOIs(
    @Query('lat') lat: number,
    @Query('lon') lon: number,
    @Query('radius') radius = 2000,
    @Query('kinds') kinds = 'interesting_places',
    @Query('limit') limit = 50,
  ) {
    const data = await this.openTripService.getNearbyPOIs(
      lat,
      lon,
      radius,
      kinds,
      limit,
    );
    return BaseResponse.successResponse(data, 'POIs retrieved successfully');
  }

  @Get('poi/:xid')
  async getPlaceDetail(@Param('xid') xid: string) {
    const data = await this.openTripService.getPlaceDetails(xid);
    return BaseResponse.successResponse(
      data,
      'Place details fetched successfully',
    );
  }

  @Get(':countryCode/overview')
  async getOverview(
    @Param('countryCode') countryCode: string,
    @Query('lat') lat: number,
    @Query('lon') lon: number,
    @Query('radius') radius = 2000,
  ) {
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

    return BaseResponse.successResponse(
      response,
      'Local travel overview fetched successfully',
    );
  }

  // ✅ Individual fallback service endpoints

  @Get(':countryCode/safety')
  async getSafety(@Param('countryCode') countryCode: string) {
    const safety = await this.safetyService.getSafetyRating(countryCode);
    return BaseResponse.successResponse({ safety }, 'Safety advisory fetched');
  }

  @Get(':countryCode/customs')
  async getCustoms(@Param('countryCode') countryCode: string) {
    const customs = await this.customsService.getCustomsExtract(countryCode);
    return BaseResponse.successResponse(
      { customs },
      'Customs & etiquette fetched',
    );
  }

  @Get(':countryCode/comms')
  async getComms(@Param('countryCode') countryCode: string) {
    const comms = await this.commsService.getCommsInfo(countryCode);
    return BaseResponse.successResponse(
      { comms },
      'SIM & communication info fetched',
    );
  }

  @Get(':countryCode/tips')
  async getCommunityTips(@Param('countryCode') countryCode: string) {
    const tips = await this.communityTipService.getTipsByCountry(countryCode);
    return BaseResponse.successResponse(tips, 'Community tips fetched');
  }
}
