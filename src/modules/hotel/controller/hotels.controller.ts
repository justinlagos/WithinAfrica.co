// src/hotels/controller/hotels.controller.ts

import {
    Body,
    Controller,
    Get,
    Post,
    Query,
    UseGuards,
  } from '@nestjs/common';
  import { HotelsService } from '../service/hotels.service';
  import { HotelSearchDto } from '../dto/hotel-search.dto';
  import { HotelBookingDto } from '../dto/hotel-booking.dto';
  import { BaseResponse } from 'src/libs/core/base/base.response';
  import { validateDto } from 'src/libs/common/helpers/util';
  import { AuthGuard } from 'src/libs/common/guards/auth.guard';
  import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
  import { User } from 'src/modules/auth/entity/user.entity';
  import { PaginatedQuery } from 'src/libs/types/global-types';
  import { Param } from '@nestjs/common'; 
  import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
  @Controller({
    path: 'hotels',
    version: '1',
  })
  export class HotelsController {
    constructor(private readonly service: HotelsService) {}
  
    /**
     * @route GET /hotels/search
     * @desc Search for hotels based on city, date, and guest filters
     * @access Public
     */
    @Get('search')
    async search(@Query() query: Record<string, any>) {
      try {
        const dto = await validateDto(HotelSearchDto, query);
        const hotels = await this.service.searchHotels(dto);
        return BaseResponse.successResponse(hotels, 'Hotels fetched successfully');
      } catch (error: any) {
        return BaseResponse.errorResponse(error.message || 'Failed to fetch hotels');
      }
    }
  
    /**
     * @route POST /hotels/book
     * @desc Book a hotel and persist essential booking details
     * @access Authenticated Users Only
     */
    @Post('book')
    @UseGuards(AuthGuard)
    async bookHotel(
      @Body() dto: HotelBookingDto,
      @CurrentUser() user: User,
    ) {
      try {
        dto.userId = user.id;
        const hotel = await this.service.bookHotel(dto);
        return BaseResponse.successResponse(hotel, 'Hotel booked successfully');
      } catch (error: any) {
        return BaseResponse.errorResponse(error.message || 'Failed to book hotel');
      }
    }

    @Get('bookings')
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
      return PaginatedResponse.successResponse(result.data, result.pagination, 'Fetched');
    }

    @Post('cancel/:id')
    @UseGuards(AuthGuard)
    async cancelBooking(
    @Param('id') id: string,
    @CurrentUser() user: User,
    )   
    {
     try {
    const cancelled = await this.service.cancelBooking(id, user.id);
    return BaseResponse.successResponse(cancelled, 'Hotel booking cancelled successfully');
     }
    catch (error: any) {
    return BaseResponse.errorResponse(error.message || 'Failed to cancel booking');
     }
    }
}
  