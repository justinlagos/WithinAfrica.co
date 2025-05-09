import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
<<<<<<<<< Temporary merge branch 1
} from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { validateDto } from 'src/libs/common/helpers/util';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { HotelBookingDto } from '../dto/hotel-booking.dto';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelsService } from '../service/hotels.service';
=========
  Param,
  Logger,
} from '@nestjs/common';
import { HotelsService } from '../service/hotels.service';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { HotelBookingDto } from '../dto/hotel-booking.dto';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { validateDto } from 'src/libs/common/helpers/util';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { User } from 'src/modules/auth/entity/user.entity';
import { PaginatedQuery } from 'src/libs/types/global-types';
>>>>>>>>> Temporary merge branch 2

@Controller({
  path: 'hotels',
  version: '1',
})
export class HotelsController {
  constructor(private readonly service: HotelsService) {}

  @Get('search')
  async search(
    @Query() query: Record<string, any>,
    @Query('radius') radius = 10,
<<<<<<<<< Temporary merge branch 1
=========
    @Query('page') page = 1,
    @Query('size') size = 10,
>>>>>>>>> Temporary merge branch 2
  ) {
    const dto = await validateDto(HotelSearchDto, query);
    const hotels = await this.service.searchHotels(dto);
    return BaseResponse.successResponse(hotels, 'Hotels fetched successfully');
  }

  @Post('book')
  @UseGuards(AuthGuard)
  async bookHotel(@Body() dto: HotelBookingDto, @CurrentUser() user: User) {
    dto.userId = user.id;
    const hotel = await this.service.bookHotel(dto);
    return BaseResponse.successResponse(hotel, 'Hotel booked successfully');
  }

  @Get('bookings')
  @UseGuards(AuthGuard)
  async getBookingHistory(
    @Query() query: PaginatedQuery,
    @Query('status') status: string,
    @CurrentUser() user: User,
  ) {
    const result = await this.service.getBookingsByUser(user.id, {
      ...query,
      filterBy: 'status',
      filter: status,
    });
    return PaginatedResponse.successResponse(
      result.data,
      result.pagination,
      'Fetched',
    );
  }

  @Post('cancel/:id')
  @UseGuards(AuthGuard)
  async cancelBooking(@Param('id') id: string, @CurrentUser() user: User) {
    const cancelled = await this.service.cancelBooking(id, user.id);
    return BaseResponse.successResponse(
      cancelled,
      'Hotel booking cancelled successfully',
    );
  }
<<<<<<<<< Temporary merge branch 1
=========

  @Get('autocomplete')
  async autocompleteCity(@Query('keyword') keyword: string) {
    if (!keyword) {
      return BaseResponse.errorResponse('Keyword is required', 400);
    }
    const cities = await this.service.autocompleteCity(keyword);
    return BaseResponse.successResponse(cities, 'Cities fetched successfully');
  }

  @Get('autocomplete-list')
  async listAutocompleteCities(@Query('keyword') keyword: string) {
    if (!keyword) {
      return BaseResponse.errorResponse('Keyword is required', 400);
    }
    const cities = await this.service.getCitySuggestions(keyword);
    return BaseResponse.successResponse(cities, 'Matching cities fetched successfully');
  }
>>>>>>>>> Temporary merge branch 2
}
