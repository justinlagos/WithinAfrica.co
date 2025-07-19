import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { User } from 'src/modules/auth/entity/user.entity';
import { AvailableRide } from '../dto/availableRide.dto';
import { BookRideDto } from '../dto/bookRide.dto';
import { SearchRidesDto } from '../dto/searchRides.dto';
import { SelectRideDto } from '../dto/selectRide.dto';
import { RentalEntity } from '../entity/rental.entity';
import { CarService } from '../service/car.service';
export declare class CarController {
    private readonly carService;
    constructor(carService: CarService);
    searchRides(searchDto: SearchRidesDto): Promise<BaseResponse<AvailableRide[]>>;
    selectRide(selectDto: SelectRideDto): Promise<BaseResponse<{
        message: string;
        redirectUrl: string;
        rentalId: string;
    }>>;
    bookRide(bookDto: BookRideDto, user: User): Promise<BaseResponse<{
        message: string;
        bookingId: string;
    }>>;
    getAllBookings(query: PaginatedQuery, user: User): Promise<PaginatedResponse<RentalEntity[]>>;
    getBookingDetails(bookingId: string, user: User): Promise<BaseResponse<RentalEntity>>;
    getBookingByReference(reference: string, user: User): Promise<BaseResponse<RentalEntity>>;
}
