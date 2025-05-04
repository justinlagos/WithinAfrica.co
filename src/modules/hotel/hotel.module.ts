import { Module } from '@nestjs/common';
import { HotelsController } from './controller/hotels.controller';
import { HotelsService } from './service/hotels.service';
import { AmadeusService } from './service/amadeus.service';
import { HotelbedsService } from './service/hotelbeds.service';
import { HotelRepository } from './repository/hotels.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Hotel } from './entity/hotel.entity';
import { UserRepository } from '../auth/repository/user.repository';

@Module({
  imports: [],
  controllers: [HotelsController],
  providers: [HotelsService, AmadeusService, HotelbedsService, HotelRepository, UserRepository],
})
export class HotelModule {}
