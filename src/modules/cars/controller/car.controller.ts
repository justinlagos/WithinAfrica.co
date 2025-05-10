import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { User } from 'src/modules/auth/entity/user.entity';
import { CarSearchDto } from '../dto/car-offer-search.dto';
import { CarService } from '../service/car.service';

@Controller({
  path: 'cars',
  version: '1',
})
export class CarController {
  constructor(private readonly service: CarService) {}

  @UseGuards(AuthGuard)
  @Post('search')
  @HttpCode(200)
  async searchCars(@Body() dto: CarSearchDto, @CurrentUser() user: User) {
    const result = await this.service.searchCars(dto, user);
    return BaseResponse.successResponse(result, 'Cars fetched successfully');
  }

  @UseGuards(AuthGuard)
  @Patch('cancel/:id')
  @HttpCode(200)
  async cancelCar(@Param('id') id: string, @CurrentUser() user: User) {
    const result = await this.service.cancelCar(id, user.id);
    return BaseResponse.successResponse(
      result,
      'Car booking cancelled successfully',
    );
  }

  @UseGuards(AuthGuard)
  @Get('history')
  @HttpCode(200)
  async getUserBookingHistory(@CurrentUser() user: User) {
    const records = await this.service.getUserBookingHistory(user.id);
    return BaseResponse.successResponse(records, 'Booking history retrieved');
  }
}
