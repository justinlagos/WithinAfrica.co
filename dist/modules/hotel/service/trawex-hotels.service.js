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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var TrawexHotelsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrawexHotelsService = void 0;
const common_1 = require("@nestjs/common");
let TrawexHotelsService = TrawexHotelsService_1 = class TrawexHotelsService {
    constructor(http) {
        this.http = http;
        this.logger = new common_1.Logger(TrawexHotelsService_1.name);
        this.authParams = {
            user_id: 'withinafrica_testAPI',
            user_password: 'withinafricaTest@2025',
            access: 'Test',
            ip_address: '102.88.111.85',
        };
    }
    mapRoomsToOccupancy(rooms) {
        return rooms.map((room, index) => ({
            room_no: index + 1,
            adult: room.adults,
            child: room.children,
            child_age: room.childAges || [],
        }));
    }
    async searchHotels(dto) {
        try {
            this.logger.debug(`Trawex Search initiated for ${dto.city_name}, ${dto.country_name}`);
            const payload = {
                ...this.authParams,
                checkin: dto.checkInDate,
                checkout: dto.checkOutDate,
                city_name: dto.city_name,
                country_name: dto.country_name,
                radius: dto.radius || 20,
                requiredCurrency: 'USD',
                nationality: 'US',
                hotelCodes: [],
                maxResult: dto.size || 10,
                latitude: 0,
                longitude: 0,
                occupancy: this.mapRoomsToOccupancy(dto.rooms),
            };
            this.logger.verbose(`[Trawex] Payload sent: ${JSON.stringify(payload)}`);
            const { data } = await this.http.post('/hotel_trawexv6/hotel_search', payload);
            this.logger.verbose(`[Trawex] Raw response received`);
            const hotels = (data.itineraries || []).map((hotel) => {
                const parsedHotel = {
                    hotelId: hotel.hotelId,
                    name: hotel.hotelName || 'Unnamed Hotel',
                    city: hotel.city || '',
                    country: hotel.country || '',
                    address: hotel.address || '',
                    latitude: parseFloat(hotel.latitude || '0'),
                    longitude: parseFloat(hotel.longitude || '0'),
                    rating: hotel.hotelRating || 0,
                    price: hotel.total || 0,
                    currency: hotel.currency || 'USD',
                    amenities: hotel.facilities || [],
                    imageUrl: hotel.thumbNailUrl || '',
                };
                this.logger.debug(`[Trawex] Parsed hotel: ${parsedHotel.name}`);
                return parsedHotel;
            });
            this.logger.log(`Trawex returned ${hotels.length} hotels`);
            return {
                hotels,
                total: data.status?.totalResults || hotels.length,
                message: 'Trawex hotels fetched successfully',
            };
        }
        catch (error) {
            const errorMsg = error?.response?.data || error.message || 'Unknown error';
            this.logger.error('Trawex searchHotels failed', errorMsg);
            return {
                hotels: [],
                total: 0,
                message: 'Trawex hotel search failed',
            };
        }
    }
};
exports.TrawexHotelsService = TrawexHotelsService;
exports.TrawexHotelsService = TrawexHotelsService = TrawexHotelsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('FALLBACK_CLIENT')),
    __metadata("design:paramtypes", [Function])
], TrawexHotelsService);
//# sourceMappingURL=trawex-hotels.service.js.map