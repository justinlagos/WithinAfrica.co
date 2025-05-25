import {
    Body,
    Controller,
    Get,
    HttpCode,
    Param,
    Post,
    Delete,
    Query,
    UseGuards,
  } from '@nestjs/common';
  import { AuthGuard } from 'src/libs/common/guards/auth.guard';
  import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
  import { User } from 'src/modules/auth/entity/user.entity';
  import { BaseResponse } from 'src/libs/core/base/base.response';
  import { CountryTipService } from '../service/country-tip.service';
  import { CreateCountryTipDto, CreatePersonalTipDto } from '../dto/countrytipdto';
  import { VoteCountryTipDto } from '../dto/votecountrytipdto';
  
  
  @Controller({
    path: 'toolkit/tips',
    version: '1',
  })
  export class CountryTipController {
    constructor(private readonly service: CountryTipService) {}
  
    @UseGuards(AuthGuard)
    @Post('share')
    async share(
      @Body() dto: CreateCountryTipDto,
      @CurrentUser() user: User,
    ) {
      const tip = await this.service.shareTip(dto, user);
      return BaseResponse.successResponse(tip, 'Tip shared successfully');
    }
  
    @Get('all')
    async getAllTips(@Query('country') country?: string) {
      const tips = await this.service.getAllTips(country);
      console.log('Fetched tips:', tips);
      return BaseResponse.successResponse(tips, 'Tips retrieved successfully');
    }
  
    @UseGuards(AuthGuard)
    @Post('vote/:id')
    @HttpCode(200)
    async vote(
      @Param('id') tipId: string,
      @Body() dto: VoteCountryTipDto,
    ) {
      const updated = await this.service.vote(tipId, dto.voteType);
      return BaseResponse.successResponse(updated, 'Vote recorded');
    }

    @UseGuards(AuthGuard)
    @Get('personalized')
    async getPersonalized(@CurrentUser() user: User) {
    const data = await this.service.getPersonalizedTips(user);
    return { message: 'Personalized tips retrieved successfully', data };
    }

    @UseGuards(AuthGuard)
    @Delete('delete/:id')
    @HttpCode(204)
    async deleteTip(
    @Param('id') tipId: string,
    @CurrentUser() user: User,) 
    {
    await this.service.deleteTipByUser(tipId, user);
    return;
    }

    @UseGuards(AuthGuard)
    @Post('create')
    async createPersonalTip(
    @CurrentUser() user: User,
    @Body() dto: CreatePersonalTipDto,) 
    {
    const tip = await this.service.createPersonalTip(dto, user);
    return BaseResponse.successResponse(tip, 'Personal tip saved to your toolkit');
    }
    
    @UseGuards(AuthGuard)
    @Post('save/:tipId')
    async saveTip(
    @Param('tipId') tipId: string,
    @CurrentUser() user: User,) {
    const saved = await this.service.saveTipForUser(tipId, user);
    return BaseResponse.successResponse(saved, 'Tip saved to your dashboard');
    }

    @UseGuards(AuthGuard)
    @Get('saved')
    async getSavedTips(@CurrentUser() user: User) {
    const tips = await this.service.getSavedTips(user);
    return BaseResponse.successResponse(tips, 'Saved tips retrieved');
    }

    @UseGuards(AuthGuard)
    @Delete('unsave/:tipId')
    async unsaveTip(
    @Param('tipId') tipId: string,
    @CurrentUser() user: User,) {
    await this.service.unsaveTip(tipId, user);
    return BaseResponse.successResponse(null, 'Tip unsaved');
}

}
  