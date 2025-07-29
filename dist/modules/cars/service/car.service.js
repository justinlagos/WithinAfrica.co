"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarService = void 0;
const common_1 = require("@nestjs/common");
const util_1 = require("../../../libs/common/helpers/util");
const base_response_1 = require("../../../libs/core/base/base.response");
const car_repository_1 = require("../repository/car.repository");
const location_repository_1 = require("../repository/location.repository");
let CarService = class CarService {
    constructor(carRepository, locationRepository) {
        this.carRepository = carRepository;
        this.locationRepository = locationRepository;
    }
    async create(entity) {
        try {
            return await this.carRepository.save(entity);
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async findAll() {
        try {
            return await this.carRepository.findAll();
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async findById(id) {
        try {
            const rental = await this.carRepository.findById(id);
            if (!rental) {
                throw new common_1.NotFoundException('Rental not found');
            }
            return rental;
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async findByIdForUser(id, userId) {
        try {
            const rental = await this.findById(id);
            if (rental.userId !== userId) {
                throw new common_1.NotFoundException('Rental not found');
            }
            return rental;
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async update(id, entity) {
        try {
            return await this.carRepository.findOneAndUpdateById(id, entity);
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async delete(id) {
        try {
            await this.carRepository.deleteById(id);
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async searchRides(searchDto) {
        try {
            const mockAvailableRides = [
                {
                    id: '1',
                    rideClass: 'Economy',
                    carName: 'Toyota Corolla',
                    totalSeats: 5,
                    carType: 'Automatic',
                    bagsAccommodation: 2,
                    hasAirConditioning: true,
                    price: 45.0,
                },
                {
                    id: '2',
                    rideClass: 'Compact',
                    carName: 'Honda Civic',
                    totalSeats: 5,
                    carType: 'Manual',
                    bagsAccommodation: 3,
                    hasAirConditioning: true,
                    price: 55.0,
                },
                {
                    id: '3',
                    rideClass: 'SUV',
                    carName: 'Ford Explorer',
                    totalSeats: 7,
                    carType: 'Automatic',
                    bagsAccommodation: 5,
                    hasAirConditioning: true,
                    price: 85.0,
                },
            ];
            return base_response_1.BaseResponse.successResponse(mockAvailableRides, 'Available rides retrieved successfully');
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async selectRide(selectDto) {
        try {
            console.log(`Validating pickup: ${selectDto.pickupLocation}, dropoff: ${selectDto.dropoffLocation}`);
            const tempRentalId = `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            const result = {
                message: 'Ride selected successfully',
                redirectUrl: `/api/car/book/${tempRentalId}`,
                rentalId: tempRentalId,
                selectionData: {
                    type: selectDto.type,
                    pickupLocation: selectDto.pickupLocation,
                    dropoffLocation: selectDto.dropoffLocation,
                    pickupDate: selectDto.pickupDate,
                    pickupTime: selectDto.pickupTime,
                    dropoffDate: selectDto.dropoffDate,
                    dropoffTime: selectDto.dropoffTime,
                    includeDriver: selectDto.includeDriver,
                    rideClass: selectDto.rideClass,
                    carName: selectDto.carName,
                    carType: selectDto.carType,
                    totalSeats: selectDto.totalSeats,
                    bagsAccommodation: selectDto.bagsAccommodation,
                    hasAirConditioning: selectDto.hasAirConditioning,
                    price: selectDto.price,
                },
            };
            return base_response_1.BaseResponse.successResponse(result, 'Ride selected successfully');
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async bookRide(bookDto, userId) {
        try {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            const bookingReference = Array.from({ length: 12 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
            const rentalData = {
                bookingReference: bookingReference,
                userId,
                email: bookDto.email,
                firstName: bookDto.firstName,
                lastName: bookDto.lastName,
                title: bookDto.title,
                phoneNumber: bookDto.phoneNumber,
                dateOfBirth: new Date(bookDto.dateOfBirth),
                status: 'BOOKED',
            };
            console.log('About to save rental data:', rentalData);
            const bookedRental = await this.carRepository.save(rentalData);
            console.log('Successfully saved rental:', bookedRental);
            const result = {
                message: 'Ride booked successfully',
                bookingId: bookedRental.id,
                bookingReference: bookingReference,
            };
            return base_response_1.BaseResponse.successResponse(result, 'Ride booked successfully');
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async findAllBookings(query, userId) {
        try {
            console.log('findAllBookings called with userId:', userId);
            console.log('UserId type:', typeof userId);
            console.log('Query:', JSON.stringify(query, null, 2));
            const result = await this.carRepository.findPaginatedByUser(userId, query);
            console.log('Query result:', JSON.stringify(result, null, 2));
            return result;
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async findByBookingReference(reference, userId) {
        try {
            const rental = await this.carRepository.findByBookingReference(reference);
            if (!rental || rental.userId !== userId) {
                throw new common_1.NotFoundException('Booking not found');
            }
            return rental;
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async getLocationByName(locationName) {
        const location = await this.locationRepository.findByName(locationName);
        if (!location) {
            throw new common_1.NotFoundException(`Location ${locationName} not found`);
        }
        return location;
    }
    determineLocationType(locationName) {
        if (locationName.toLowerCase().includes('hotel') ||
            locationName.toLowerCase().includes('resort')) {
            return 'hotel';
        }
        else if (locationName.toLowerCase().includes('street') ||
            locationName.toLowerCase().includes('avenue')) {
            return 'street';
        }
        else {
            return 'town';
        }
    }
};
exports.CarService = CarService;
exports.CarService = CarService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [car_repository_1.CarRepository,
        location_repository_1.LocationRepository])
], CarService);
//# sourceMappingURL=car.service.js.map