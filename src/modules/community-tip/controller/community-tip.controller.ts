import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { User } from 'src/modules/auth/entity/user.entity';
import { CreateCommunityTipDto } from '../dto/create-community-tips-dto';
import { VoteorDownvoteCommunityTipsDto } from '../dto/vote-downvote-community-tips';
import { CommunityTipService } from '../service/community-tips-service';

@Controller({
  path: 'community-tips',
  version: '1',
})
export class CommunityTipController {
  constructor(private readonly service: CommunityTipService) {}

  @UseGuards(AuthGuard)
  @Post('share')
  async share(@Body() dto: CreateCommunityTipDto, @CurrentUser() user: User) {
    const tip = await this.service.shareTip(dto, user);
    return BaseResponse.successResponse(tip, 'Tip shared successfully');
  }

  //TODO endpoint that filter by query params eg Receent , Most Racted and Most Active
  @Get('all')
  async getAllTips(@Query('country') country?: string) {
    const tips = await this.service.getAllTips(country);
    console.log('Fetched tips:', tips);
    return BaseResponse.successResponse(tips, 'Tips retrieved successfully');
  }

  //TODO ENDPOINT TO FILTER BY CATEGORY
  @UseGuards(AuthGuard)
  @Post('vote/:id')
  @HttpCode(200)
  async vote(
  @Param('id') tipId: string,
  @Body() dto: VoteorDownvoteCommunityTipsDto,
  @CurrentUser() user: User,
) {
  const updated = await this.service.vote(tipId, dto.voteType, user);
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
  async deleteTip(@Param('id') tipId: string, @CurrentUser() user: User) {
    await this.service.deleteTipByUser(tipId, user);
    return;
  }
}
