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
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightBookingRepository = void 0;
const base_repository_1 = require("../../../libs/core/base/base.repository");
const tr_flight_booking_entity_1 = require("../entity/tr_flight-booking.entity");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
let FlightBookingRepository = class FlightBookingRepository extends base_repository_1.BaseRepository {
    constructor(em) {
        super(em.getRepository(tr_flight_booking_entity_1.FlightBooking));
        this.em = em;
    }
    async findAllBookings() {
        return this.findAll();
    }
    async findById(id) {
        return this.findOne({ where: { id } });
    }
    async findByBookingReference(ref) {
        return this.findOne({ where: { bookingReference: ref } });
    }
    async findPaginatedByUser(userId, query) {
        return this.findPaginated({
            page: query.page,
            size: query.size,
            order: query.order || 'desc',
            orderBy: query.orderBy || 'createdAt',
            ...query,
        }, {
            where: { userId },
        });
    }
};
exports.FlightBookingRepository = FlightBookingRepository;
exports.FlightBookingRepository = FlightBookingRepository = __decorate([
    __param(0, (0, typeorm_2.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_1.EntityManager])
], FlightBookingRepository);
//# sourceMappingURL=flight-booking.repository.js.map