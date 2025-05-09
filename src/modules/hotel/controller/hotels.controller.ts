import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,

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



@Controller({
  path: 'hotels',
  version: '1',
})
export class HotelsController {
  constructor(private readonly service: HotelsService) {}
  private readonly logger = new Logger(HotelsController.name);

  @Get('search')
  async search(
    @Query() query: Record<string, any>,
    @Query('radius') radius = 10,
    @Query('page') page = 1,
    @Query('size') size = 10,

  ) {
    this.logger.debug(`Hotel search triggered with query: ${JSON.stringify(query)} and radius: ${radius}`);

    const dto = await validateDto(HotelSearchDto, query);
    dto.radius = +radius;
    dto.page = +page;
    dto.size = +size;

    this.logger.debug(`Normalized search DTO: ${JSON.stringify(dto)}`);

    if (dto.destination.length !== 3 || dto.destination !== dto.destination.toUpperCase()) {
      this.logger.debug(`Destination "${dto.destination}" is not IATA code. Triggering autocomplete...`);

      const cities = await this.service.autocompleteCity(dto.destination);
      if (cities.length > 0) {
        dto.destination = cities[0].iataCode;
        this.logger.debug(`Autocomplete matched IATA code: ${dto.destination}`);
      } else {
        this.logger.warn(`No city matched for keyword: "${dto.destination}"`);
        return BaseResponse.errorResponse('Invalid city. Please check your destination.', 400);
      }
    }

    const result = await this.service.searchHotels(dto);
    if (! result || !Array.isArray(result.hotels)){

      this.logger.warn('❌ searchHotels returned null or invalid structure.');
    return PaginatedResponse.successResponse([], { page: dto.page, size: dto.size, total: 0 }, 'No hotels found');
  }
    
    this.logger.debug(`Hotel search completed. Found ${result.hotels.length} results.`);

    return PaginatedResponse.successResponse(
      result.hotels,
      {
        page: dto.page,
        size: dto.size,
        total: result.total,
      },
      'Hotels fetched successfully',
    );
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

}
