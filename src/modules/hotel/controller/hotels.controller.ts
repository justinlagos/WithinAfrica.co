import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Logger,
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
import { HotelsService } from '../service/hotels.service';
import { HotelSearchDto } from '../dto/hotel-search.dto';
import { ValidationPipe } from '@nestjs/common';
import { HotelBookingWrapperDto } from '../dto/hotel-booking.dto';
import { AmadeusService } from '../service/amadeus.service';
@Controller({
  path: 'hotels',
  version: '1',
})
export class HotelsController {
  private readonly logger = new Logger(HotelsController.name);

  constructor(
    private readonly service: HotelsService,
    private readonly amadeusService: AmadeusService,
  ) {}

  @Post('search')
  @HttpCode(200)
  async search(@Body() body: HotelSearchDto) {
    this.logger.debug(
      `Hotel search triggered with payload: ${JSON.stringify(body)}`,
    );

    const dto = await validateDto(HotelSearchDto, body);

    dto.guests = dto.rooms.reduce((sum, r) => sum + r.adults, 0);

    let resolvedCityName = dto.destination;

    if (
      dto.destination.length !== 3 ||
      dto.destination !== dto.destination.toUpperCase()
    ) {
      this.logger.debug(`Resolving city keyword: ${dto.destination}`);
      const cities = await this.service.autocompleteCity(dto.destination);

      if (!cities.length) {
        throw new HttpException(
          'Invalid city. Please verify your input.',
          HttpStatus.BAD_REQUEST,
        );
      }

      dto.destination = cities[0].iataCode;
      resolvedCityName = cities[0].name || dto.destination;
      dto.city_name = cities[0].name;
      dto.country_name = cities[0].country || 'United Arab Emirates'; // fallback default
    } else {
      dto.city_name = resolvedCityName;
      dto.country_name = 'United Arab Emirates';
    }

    (dto as any).resolvedCityName = resolvedCityName;

    const result = await this.service.searchHotels(dto);

    if (
      !result ||
      !Array.isArray(result.hotels) ||
      result.hotels.length === 0
    ) {
      return PaginatedResponse.successResponse(
        [],
        { page: dto.page, size: dto.size, total: 0 },
        result?.message ||
          `No hotels with offers available in ${resolvedCityName}`,
      );
    }

    return PaginatedResponse.successResponse(
      result.hotels,
      { page: dto.page, size: dto.size, total: result.total },
      result.message || 'Hotels fetched successfully',
    );
  }

  @Get(':id/rooms')
  @HttpCode(200)
  async getRooms(
    @Param('id') hotelId: string,
    @Query()
    query: {
      checkInDate: string;
      checkOutDate: string;
      adults: number;
      children?: number;
    },
  ) {
    this.logger.log(`[GET /hotels/${hotelId}/rooms] Fetching room offers`);
    try {
      const rooms = await this.service.getHotelRooms(hotelId, query);
      return BaseResponse.successResponse(
        rooms,
        'Hotel rooms fetched successfully',
      );
    } catch (error) {
      this.logger.error(`[GET /hotels/${hotelId}/rooms] Failed`, error);
      throw new HttpException(
        'Failed to fetch hotel room offers',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

 @Post('offer/:offerId/book')
@HttpCode(200)
@UseGuards(AuthGuard)
async bookHotel(
  @Param('offerId') offerId: string,
  @Body(new ValidationPipe({ transform: true }))
  bookingWrapper: HotelBookingWrapperDto,
  @CurrentUser() user: User,
) {
  this.logger.debug(
    'RAW booking wrapper:',
    JSON.stringify(bookingWrapper, null, 2),
  );
  this.logger.log(`Booking hotel offer ${offerId} for user ${user.email}`);

  // ← pass the whole wrapper now, not bookingWrapper.data
  const { amadeusConfirmation, localBooking } =
    await this.amadeusService.bookHotel(offerId, bookingWrapper, user);

  return BaseResponse.successResponse(
    { amadeusConfirmation, localBooking },
    'Hotel booked successfully',
  );
}

  @Get('bookings')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  async getBookingHistory(
    @Query() query: PaginatedQuery,
    @Query('status') status: string,
    @CurrentUser() user: User,
  ) {
    const result = await this.service.getBookingsByUser(user.id, {
      page: query.page,
      size: query.size,
      status: status,
    });

    const hasResults = result.data.length > 0;

    const message = hasResults
      ? 'Bookings fetched successfully'
      : status
        ? `No ${status.toUpperCase()} bookings found`
        : 'No bookings found';

    return PaginatedResponse.successResponse(
      result.data,
      result.pagination,
      message,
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
  @HttpCode(200)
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

  @Get('city/:cityCode/hotel-ids')
  @HttpCode(200)
  async listHotelIdsByCity(@Param('cityCode') cityCode: string) {
    const hotels = await this.service.getRawHotelsByCity(cityCode);
    return BaseResponse.successResponse(hotels, `Hotels in ${cityCode} listed`);
  }

  // @Post('v1/book')
  // @HttpCode(200)
  // @UseGuards(AuthGuard)
  // async bookAmadeusV1Hotel(
  // @Body(new ValidationPipe({ transform: true })) body: BookingRequestDto,
  // @CurrentUser() user: User,
  // ) {
  // const result = await this.service.bookHotel(body, user);
  // return BaseResponse.successResponse(result, 'Hotel booked successfully');
  // }

  @Get('details')
  @HttpCode(200)
  async getHotelDetails(
    @Query('hotelId') hotelId: string,
    @Query('checkInDate') checkInDate?: string,
    @Query('checkOutDate') checkOutDate?: string,
    @Query('adults') adults?: string,
    @Query('children') children?: string,
    @Query('childAge') childAge?: string,
    @Query('roomQuantity') roomQuantity?: string,
    @Query('currency') currency?: string,
  ) {
    if (!adults || isNaN(+adults)) {
      throw new HttpException(
        'Adults parameter is required and must be a number',
        HttpStatus.BAD_REQUEST,
      );
    }

    const guest: {
      adults: number;
      children?: number;
      childAges?: number[];
    } = {
      adults: parseInt(adults),
    };

    if (children && !isNaN(+children)) {
      guest.children = parseInt(children);
    }

    if (childAge) {
      const ages = childAge
        .split(',')
        .map((a) => parseInt(a))
        .filter((n) => !isNaN(n));
      if (ages.length) guest.childAges = ages;
    }

    const result = await this.service.getHotelDetailsById(hotelId, {
      checkInDate,
      checkOutDate,
      guests: [guest],
      roomQuantity: roomQuantity ? parseInt(roomQuantity) : undefined,
      currency,
    });

    return BaseResponse.successResponse(result, 'Hotel details fetched');
  }
}
