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
var HotelsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelsService = void 0;
const common_1 = require("@nestjs/common");
const util_1 = require("../../../libs/common/helpers/util");
const hotels_repository_1 = require("../repository/hotels.repository");
const amadeus_service_1 = require("./amadeus.service");
const trawex_hotels_service_1 = require("./trawex-hotels.service");
const common_2 = require("../../../libs/common");
let HotelsService = HotelsService_1 = class HotelsService {
    constructor(hotelRepository, amadeusService, trawexService) {
        this.hotelRepository = hotelRepository;
        this.amadeusService = amadeusService;
        this.trawexService = trawexService;
        this.logger = new common_1.Logger(HotelsService_1.name);
    }
    async create(entity) {
        this.logger.log('Creating new hotel booking');
        try {
            const hotel = this.hotelRepository.create(entity);
            const saved = await this.hotelRepository.save(hotel);
            this.logger.log('Hotel booking saved successfully');
            return saved;
        }
        catch (error) {
            this.logger.error('Error creating hotel booking', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findAll() {
        this.logger.log('Fetching all hotel records');
        try {
            return await this.hotelRepository.findAll();
        }
        catch (error) {
            this.logger.error('Error fetching all hotels', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async update(id, entity) {
        this.logger.log(`Updating hotel record with ID: ${id}`);
        try {
            await this.hotelRepository.findOneAndUpdateById(id, entity);
            return await this.findById(id);
        }
        catch (error) {
            this.logger.error(`Error updating hotel with ID: ${id}`, error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async delete(id) {
        this.logger.log(`Deleting hotel with ID: ${id}`);
        try {
            await this.hotelRepository.deleteById(id);
        }
        catch (error) {
            this.logger.error(`Error deleting hotel with ID: ${id}`, error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findById(id) {
        this.logger.log(`Fetching hotel by ID: ${id}`);
        try {
            const hotel = await this.hotelRepository.findById(id);
            if (!hotel)
                throw new Error('Hotel not found');
            return hotel;
        }
        catch (error) {
            this.logger.error(`Error finding hotel with ID: ${id}`, error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findPaginated(query) {
        this.logger.log('Fetching paginated hotel data');
        try {
            return await this.hotelRepository.findPaginated(query);
        }
        catch (error) {
            this.logger.error('Error fetching paginated hotels', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findByCity(city) {
        this.logger.log(`Fetching hotels by city: ${city}`);
        try {
            return await this.hotelRepository.findByCity(city);
        }
        catch (error) {
            this.logger.error(`Error fetching hotels for city: ${city}`, error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async searchHotels(dto) {
        this.logger.log(`Starting hotel search for destination: ${dto.destination}`);
        try {
            if (dto.destination.length !== 3 ||
                dto.destination !== dto.destination.toUpperCase()) {
                this.logger.debug(`Resolving city: ${dto.destination}`);
                const cities = await this.autocompleteCity(dto.destination);
                if (!cities.length) {
                    throw new Error(`Invalid city name: ${dto.destination}`);
                }
                dto.destination = cities[0].iataCode;
                dto.city_name = cities[0].name;
                dto.country_name = cities[0].country || 'United Arab Emirates';
            }
            const [amadeusResult, trawexResult] = await Promise.allSettled([
                this.amadeusService.searchHotels(dto),
                this.trawexService.searchHotels(dto),
            ]);
            const hotelsA = amadeusResult.status === 'fulfilled' ? amadeusResult.value.hotels : [];
            const hotelsB = trawexResult.status === 'fulfilled' ? trawexResult.value.hotels : [];
            const hotels = [...hotelsA, ...hotelsB];
            const total = hotels.length;
            const message = [
                amadeusResult.status === 'fulfilled' ? 'Amadeus OK' : 'Amadeus failed',
                trawexResult.status === 'fulfilled' ? 'Trawex OK' : 'Trawex failed',
            ].join(' | ');
            this.logger.log(`Hotel search completed. Total results: ${total}`);
            return { hotels, total, message };
        }
        catch (error) {
            this.logger.error('Hotel search failed', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async persistBookHotel(hotel) {
        this.logger.log(`Booking hotel: ${hotel.name}`);
        try {
            const entity = this.hotelRepository.create({
                hotelId: hotel.hotelId,
                name: hotel.name,
                city: hotel.city,
                country: hotel.country || '',
                checkInDate: hotel.checkInDate,
                checkOutDate: hotel.checkOutDate,
                userId: hotel.userId,
                numberOfGuests: hotel.numberOfGuests,
                roomType: hotel.roomType || '',
                bookingReference: hotel.bookingReference || '',
                status: common_2.BookingStatus.BOOKED,
                isWishlisted: false,
                price: hotel.price || 0,
                currency: hotel.currency || '',
                rating: hotel.rating || 0,
                amenities: hotel.amenities || [],
                latitude: hotel.latitude || null,
                longitude: hotel.longitude || null,
            });
            const saved = await this.hotelRepository.save(entity);
            this.logger.log('Hotel booking saved successfully');
            return saved;
        }
        catch (error) {
            this.logger.error('Error booking hotel', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getBookingsByUser(userId, query) {
        this.logger.log(`Fetching bookings for user: ${userId}`);
        try {
            return await this.hotelRepository.findPaginatedByUser(userId, query);
        }
        catch (error) {
            this.logger.error('Error fetching user bookings', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async cancelBooking(id, userId) {
        this.logger.log(`Cancelling booking ID: ${id} for user: ${userId}`);
        try {
            const booking = await this.hotelRepository.findById(id);
            if (!booking || booking.userId !== userId) {
                throw new Error('Booking not found or access denied');
            }
            const today = new Date();
            const checkIn = new Date(booking.checkInDate);
            if (checkIn <= today) {
                throw new Error('Cannot cancel bookings on or after check-in date');
            }
            booking.status = common_2.BookingStatus.CANCELLED;
            const saved = await this.hotelRepository.save(booking);
            this.logger.log('Booking cancelled successfully');
            return saved;
        }
        catch (error) {
            this.logger.error('Error cancelling booking', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async autocompleteCity(keyword) {
        this.logger.debug(`Autocomplete search for keyword: ${keyword}`);
        try {
            const rawCities = await this.amadeusService.getCitiesByKeyword(keyword);
            return rawCities.map((city) => ({
                name: city.name,
                iataCode: city.iataCode,
                country: city.address?.countryCode || '',
            }));
        }
        catch (error) {
            this.logger.error('Error in autocompleteCity', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getCitySuggestions(keyword) {
        this.logger.debug(`Fetching city suggestions for keyword: ${keyword}`);
        try {
            const cities = await this.amadeusService.getCitiesByKeyword(keyword);
            return cities.map((city) => ({
                name: city.name,
                iataCode: city.iataCode,
                country: city.address?.countryCode || '',
            }));
        }
        catch (error) {
            this.logger.error('Error in getCitySuggestions', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getHotelDetailsById(hotelId, query) {
        this.logger.log(`Fetching hotel details by ID: ${hotelId}`);
        try {
            const checkInDate = query.checkInDate || new Date().toISOString().split('T')[0];
            const checkOutDate = query.checkOutDate ||
                new Date(Date.now() + 86400000).toISOString().split('T')[0];
            const guests = query.guests?.length ? query.guests : [{ adults: 1 }];
            const roomQuantity = query.roomQuantity || 1;
            const [detailsResponse, ratingsResponse, offersResponse] = await Promise.all([
                this.amadeusService.getHotelById(hotelId),
                this.amadeusService.getHotelRating(hotelId),
                this.amadeusService.getHotelOffersById(hotelId, {
                    checkInDate,
                    checkOutDate,
                    guests,
                    roomQuantity,
                    currency: query.currency,
                }),
            ]);
            const hotel = detailsResponse?.[0];
            const rating = ratingsResponse?.[0];
            if (!hotel)
                throw new Error('Hotel not found');
            return {
                hotelId: hotel.hotelId,
                name: hotel.name,
                address: hotel.address,
                geoCode: hotel.geoCode,
                description: hotel.description?.text || '',
                rating: rating?.overallRating || 0,
                sentiments: rating?.sentiments || {},
                amenities: hotel.amenities || [],
                images: hotel.images || [],
                rooms: offersResponse || [],
            };
        }
        catch (error) {
            this.logger.error('Error fetching hotel details', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getHotelRooms(hotelId, query) {
        this.logger.debug(`Fetching rooms for hotel ID: ${hotelId}`);
        try {
            const guests = [
                {
                    adults: query.adults || 1,
                    children: query.children || 0,
                },
            ];
            const rooms = await this.amadeusService.getHotelOffersById(hotelId, {
                checkInDate: query.checkInDate,
                checkOutDate: query.checkOutDate,
                guests,
            });
            return rooms;
        }
        catch (error) {
            this.logger.error('Error fetching hotel rooms', error);
            throw error;
        }
    }
    async bookHotelOffer(offerId, dto, user) {
        this.logger.log(`Booking hotel offer ID: ${offerId} for user: ${user.id}`);
        try {
            const { amadeusConfirmation, localBooking } = await this.amadeusService.bookHotel(offerId, dto, user);
            const saved = await this.hotelRepository.save(this.hotelRepository.create(localBooking));
            return {
                message: 'Hotel booked and saved locally',
                confirmation: amadeusConfirmation,
                local: saved,
            };
        }
        catch (error) {
            this.logger.error('Error booking hotel offer', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getRawHotelsByCity(cityCode) {
        this.logger.debug(`Fetching raw hotel list for city code: ${cityCode}`);
        try {
            const hotels = await this.amadeusService.getHotelsByCityCode(cityCode);
            return hotels.map((hotel) => ({
                hotelId: hotel.hotelId,
                name: hotel.name,
                latitude: hotel.geoCode?.latitude,
                longitude: hotel.geoCode?.longitude,
            }));
        }
        catch (error) {
            this.logger.error('Error fetching raw hotels by city', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.HotelsService = HotelsService;
exports.HotelsService = HotelsService = HotelsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [hotels_repository_1.HotelRepository,
        amadeus_service_1.AmadeusService,
        trawex_hotels_service_1.TrawexHotelsService])
], HotelsService);
//# sourceMappingURL=hotels.service.js.map