import {
  Body,
  Controller,
  HttpCode,
  HttpException,
  HttpStatus,
  Logger,
  Param,
  Post,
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
  private readonly logger = new Logger(HotelsController.name);

  @Post('search')
  @HttpCode(200)
  async search(@Body() body: HotelSearchDto) {
    this.logger.debug(
      `Hotel search triggered with payload: ${JSON.stringify(body)}`,
    );

    const dto = await validateDto(HotelSearchDto, body);

    this.logger.debug(`Normalized search DTO: ${JSON.stringify(dto)}`);

    // Handle destination if not IATA
    if (
      dto.destination.length !== 3 ||
      dto.destination !== dto.destination.toUpperCase()
    ) {
      this.logger.debug(
        `Destination "${dto.destination}" is not IATA code. Triggering autocomplete...`,
      );
      const cities = await this.service.autocompleteCity(dto.destination);

      if (cities.length === 0) {
        this.logger.warn(`No city matched for keyword: "${dto.destination}"`);
        throw new HttpException(
          'Please verify this is a city, not a country or region.',
          HttpStatus.BAD_REQUEST,
        );
      }

      dto.destination = cities[0].iataCode;
      this.logger.debug(`Autocomplete matched IATA code: ${dto.destination}`);
    }

    const result = await this.service.searchHotels(dto);

    if (
      !result ||
      !Array.isArray(result.hotels) ||
      result.hotels.length === 0
    ) {
      const city = body.destination;
      const message = `No hotels found in ${city}`;
      this.logger.warn(message);
      return PaginatedResponse.successResponse(
        [],
        {
          page: dto.page,
          size: dto.size,
          total: 0,
        },
        message,
      );
    }

    const responseMessage = result.message || 'Hotels fetched successfully';

    this.logger.debug(
      `Hotel search completed. Found ${result.hotels.length} result(s).`,
    );

    return PaginatedResponse.successResponse(
      result.hotels,
      {
        page: dto.page,
        size: dto.size,
        total: result.total,
      },
      responseMessage,
    );
  }

  @Post('book')
  @UseGuards(AuthGuard)
  async bookHotel(@Body() dto: HotelBookingDto, @CurrentUser() user: User) {
    dto.userId = user.id;
    const hotel = await this.service.bookHotel(dto);
    return BaseResponse.successResponse(hotel, 'Hotel booked successfully');
  }

  @Post('bookings')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  async getBookingHistory(
    @Body() query: PaginatedQuery,
    @Body('status') status: string,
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
  @HttpCode(200)
  @UseGuards(AuthGuard)
  async cancelBooking(@Param('id') id: string, @CurrentUser() user: User) {
    const cancelled = await this.service.cancelBooking(id, user.id);
    return BaseResponse.successResponse(
      cancelled,
      'Hotel booking cancelled successfully',
    );
  }

  @Post('autocomplete')
  @HttpCode(200)
  async autocompleteCity(@Body('keyword') keyword: string) {
    if (!keyword) {
      return BaseResponse.errorResponse('Keyword is required', 400);
    }
    const cities = await this.service.autocompleteCity(keyword);
    return BaseResponse.successResponse(cities, 'Cities fetched successfully');
  }

  @Post('autocomplete-list')
  async listAutocompleteCities(@Body('keyword') keyword: string) {
    if (!keyword) {
      return BaseResponse.errorResponse('Keyword is required', 400);
    }
    const cities = await this.service.getCitySuggestions(keyword);
    return BaseResponse.successResponse(
      cities,
      'Matching cities fetched successfully',
    );
  }
}
