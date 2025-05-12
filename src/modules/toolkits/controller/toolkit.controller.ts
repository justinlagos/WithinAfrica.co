import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { ToolkitCategory } from 'src/libs/common';
import { TravelStyle } from 'src/libs/common/constants';
import { validateDto } from 'src/libs/common/helpers/util';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { CreateToolkitEntryDto } from '../dto/create-toolkit-entry.dto';
import { UpdateToolkitEntryDto } from '../dto/update-toolkit-entry.dto';
import { ToolkitService } from '../service/toolkit.service';

@Controller({
  path: 'toolkit',
  version: '1',
})
export class ToolkitController {
  constructor(private readonly toolkitService: ToolkitService) {}

  @Post()
  async create(@Body() dto: CreateToolkitEntryDto) {
    const validated = await validateDto(CreateToolkitEntryDto, dto);
    const entry = await this.toolkitService.create(validated);
    return BaseResponse.successResponse(entry, 'Toolkit entry created');
  }

  @Get()
  async findAll(@Query('category') category?: ToolkitCategory) {
    const entries = category
      ? await this.toolkitService.findByCategory(category)
      : await this.toolkitService.findAllGrouped();
    return BaseResponse.successResponse(entries, 'Toolkit entries fetched');
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const entry = await this.toolkitService.findOne(id);
    return BaseResponse.successResponse(entry, 'Toolkit entry found');
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateToolkitEntryDto) {
    const validated = await validateDto(UpdateToolkitEntryDto, dto);
    const updated = await this.toolkitService.update(id, validated);
    return BaseResponse.successResponse(updated, 'Toolkit entry updated');
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const deleted = await this.toolkitService.remove(id);
    return BaseResponse.successResponse(deleted, 'Toolkit entry deleted');
  }

  @Get('planner/budget')
  async getBudgetEstimate(
    @Query('country') country: string,
    @Query('days') days: string,
    @Query('people') people: string,
    @Query('style') style: TravelStyle,
  ) {
    const result = await this.toolkitService.getBudgetEstimate({
      country,
      days: parseInt(days, 10),
      people: parseInt(people, 10),
      style,
    });
    return BaseResponse.successResponse(result, 'Budget estimate calculated');
  }

  @Get('weather')
  async getWeather(@Query('city') city: string) {
    const result = await this.toolkitService.getWeather(city);
    return BaseResponse.successResponse(result, 'Weather data fetched');
  }

  @Get('timezone')
  async getTimezone(@Query('city') city: string) {
    const result = await this.toolkitService.getTimezone(city);
    return BaseResponse.successResponse(result, 'Timezone data fetched');
  }

  @Get('convert')
  async convertCurrency(
    @Query('from') from: string,
    @Query('to') to: string,
    @Query('amount') amount: string,
  ) {
    const result = await this.toolkitService.convertCurrency(
      from,
      to,
      parseFloat(amount),
    );
    return BaseResponse.successResponse(result, 'Currency converted');
  }

  @Get('packing-list/pdf')
  async downloadPackingList(
    @Query('items') items: string,
    @Res() res: Response,
  ) {
    const itemList = items?.split(',').map((i) => i.trim()) || [];
    return await this.toolkitService.generatePackingListPDF(itemList, res);
  }
}
