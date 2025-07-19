import { BaseResponse } from 'src/libs/core/base/base.response';
import { BaseService } from 'src/libs/core/base/base.service';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { AvailableRide } from '../dto/availableRide.dto';
import { BookRideDto } from '../dto/bookRide.dto';
import { SearchRidesDto } from '../dto/searchRides.dto';
import { SelectRideDto } from '../dto/selectRide.dto';
import { RentalEntity } from '../entity/rental.entity';
import { CarRepository } from '../repository/car.repository';
import { LocationRepository } from '../repository/location.repository';
export declare class CarService implements BaseService<RentalEntity> {
    private readonly carRepository;
    private readonly locationRepository;
    constructor(carRepository: CarRepository, locationRepository: LocationRepository);
    create(entity: RentalEntity): Promise<RentalEntity>;
    findAll(): Promise<RentalEntity[]>;
    findById(id: string): Promise<RentalEntity>;
    findByIdForUser(id: string, userId: string): Promise<RentalEntity>;
    update(id: string, entity: Partial<RentalEntity>): Promise<RentalEntity>;
    delete(id: string): Promise<void>;
    searchRides(searchDto: SearchRidesDto): Promise<BaseResponse<AvailableRide[]>>;
    selectRide(selectDto: SelectRideDto): Promise<BaseResponse<any>>;
    bookRide(bookDto: BookRideDto, userId: string): Promise<BaseResponse<{
        message: string;
        bookingId: string;
    }>>;
    findAllBookings(query: PaginatedQuery, userId: string): Promise<{
        data: RentalEntity[];
        pagination: {
            total: number;
            page: number;
            size: number;
        };
    }>;
    findByBookingReference(reference: string, userId: string): Promise<RentalEntity>;
    private getLocationByName;
    private determineLocationType;
}
