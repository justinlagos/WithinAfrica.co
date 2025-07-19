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
var HotelbedsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelbedsService = void 0;
const common_1 = require("@nestjs/common");
const util_1 = require("../../../libs/common/helpers/util");
let HotelbedsService = HotelbedsService_1 = class HotelbedsService {
    constructor(http) {
        this.http = http;
        this.logger = new common_1.Logger(HotelbedsService_1.name);
    }
    async searchHotels(payload) {
        const { destination, checkInDate, checkOutDate, guests } = payload;
        try {
            const response = await this.http.get('/hotel-api/1.0/hotels', {
                params: {
                    destination,
                    checkIn: checkInDate,
                    checkOut: checkOutDate,
                    occupancies: JSON.stringify([{ adults: guests, rooms: 1 }]),
                },
            });
            const hotels = response.data?.hotels || [];
            return hotels.map((hotel) => ({
                id: hotel.code?.toString() || '',
                name: hotel.name?.content || 'Unnamed Hotel',
                city: hotel.city?.content || destination,
                country: hotel.country?.content || '',
                latitude: hotel.coordinates?.latitude || 0,
                longitude: hotel.coordinates?.longitude || 0,
                price: hotel.minRate || 0,
                currency: hotel.currency || 'USD',
                rating: parseFloat(hotel.categoryCode) || 0,
                amenities: hotel.facilities?.map((f) => f.description?.content) || [],
            }));
        }
        catch (error) {
            this.logger.error('Hotelbeds API failed:', error?.response?.data || error.message);
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.HotelbedsService = HotelbedsService;
exports.HotelbedsService = HotelbedsService = HotelbedsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('HOTELBEDS_CLIENT')),
    __metadata("design:paramtypes", [Function])
], HotelbedsService);
//# sourceMappingURL=hotelbeds.service.js.map