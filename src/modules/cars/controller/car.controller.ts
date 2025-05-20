import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  ValidationPipe,
  UsePipes,
  UseGuards
} from '@nestjs/common';
import { CarService } from '../service/car.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import {SearchLocationsDto} from '../dto/SearchLocations.dto';
import {SearchRidesDto} from '../dto/searchRides.dto';
import {SelectRideDto} from '../dto/selectRide.dto';
import {BookRideDto} from '../dto/bookRide.dto';
import {AvailableRide} from '../dto/availableRide.dto';
import {LocationSearchResult} from '../dto/location-search-result.dto';
import { RentalEntity } from '../entity/rental.entity';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { User } from 'src/modules/auth/entity/user.entity';

@Controller({
  path: 'car',
  version: '1',
})
export class CarController {
  constructor(private readonly carService: CarService) {}

  @Get('search-locations')
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ValidationPipe({ transform: true }))
  async searchLocations(
    @Query() searchDto: SearchLocationsDto
  ): Promise<BaseResponse<LocationSearchResult[]>> {
    return await this.carService.searchLocations(searchDto);
  }

  @Post('search-rides')
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ValidationPipe({ transform: true }))
  async searchRides(
    @Body() searchDto: SearchRidesDto
  ): Promise<BaseResponse<AvailableRide[]>> {
    return await this.carService.searchRides(searchDto);
  }

  @Post('select-ride')
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ValidationPipe({ transform: true }))
  async selectRide(
    @Body() selectDto: SelectRideDto
  ): Promise<BaseResponse<{ message: string; redirectUrl: string; rentalId: string }>> {
    return await this.carService.selectRide(selectDto);
  }

  @Post('book')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(new ValidationPipe({ transform: true }))
  async bookRide(
    @Body() bookDto: BookRideDto,
    @CurrentUser() user: User
  ): Promise<BaseResponse<{ message: string; bookingId: string }>> {
  console.log('Current user from token:', user);
  console.log('User ID:', user.id);
  console.log('User ID type:', typeof user.id);
    return await this.carService.bookRide(bookDto, user.id);
  }

  // Get all bookings for authenticated user
  @Get('bookings')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async getAllBookings(
    @Query() query: PaginatedQuery,
    @CurrentUser() user: User
  ): Promise<PaginatedResponse<RentalEntity[]>> {
    const { data, pagination } = await this.carService.findAllBookings(query, user.id);
    return PaginatedResponse.successResponse<RentalEntity[]>(
      data,
      pagination,
      'Bookings retrieved successfully.'
    );
  }

  // Get specific booking by ID for authenticated user
  @Get('booking/:bookingId')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async getBookingDetails(
    @Param('bookingId') bookingId: string,
    @CurrentUser() user: User
  ): Promise<BaseResponse<RentalEntity>> {
    const booking = await this.carService.findByIdForUser(bookingId, user.id);
    return BaseResponse.successResponse(
      booking,
      'Booking retrieved successfully.'
    );
  }

  // Get booking by reference for authenticated user
  @Get('booking-reference/:reference')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  async getBookingByReference(
    @Param('reference') reference: string,
    @CurrentUser() user: User
  ): Promise<BaseResponse<RentalEntity>> {
    const booking = await this.carService.findByBookingReference(reference, user.id);
    return BaseResponse.successResponse(
      booking,
      'Booking retrieved by reference.'
    );
  }
}