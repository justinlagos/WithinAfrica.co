import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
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
}
