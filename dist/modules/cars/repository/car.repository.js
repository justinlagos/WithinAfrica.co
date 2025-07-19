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
exports.CarRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const base_repository_1 = require("../../../libs/core/base/base.repository");
const rental_entity_1 = require("../entity/rental.entity");
let CarRepository = class CarRepository extends base_repository_1.BaseRepository {
    constructor(entityManager) {
        super(entityManager.getRepository(rental_entity_1.RentalEntity));
        this.entityManager = entityManager;
    }
    async findByBookingReference(reference) {
        return this.findOne({
            where: { bookingReference: reference }
        });
    }
    async findByUserId(userId) {
        return this.findAll({
            where: { userId }
        });
    }
    async findBookedRentals() {
        return this.findAll({
            where: { status: 'BOOKED' }
        });
    }
    async findOneAndUpdateById(id, entity) {
        return this.findOneAndUpdate({ id }, entity);
    }
    async deleteById(id) {
        return this.delete({ id });
    }
    async findById(id) {
        return this.findOne({
            where: { id }
        });
    }
    async findPaginatedByUser(userId, query) {
        return this.findPaginated({
            page: query.page,
            size: query.size,
            order: query.order || 'desc',
            orderBy: query.orderBy || 'createdAt',
            ...query,
        }, {
            where: {
                userId,
                status: 'BOOKED'
            }
        });
    }
    async findPaginatedBookings(query) {
        return this.findPaginated({
            page: query.page,
            size: query.size,
            order: query.order || 'desc',
            orderBy: query.orderBy || 'createdAt',
            ...query,
        }, {
            where: {
                status: 'BOOKED'
            }
        });
    }
    async findByIdAndUserId(id, userId) {
        return this.findOne({
            where: {
                id,
                userId
            }
        });
    }
    async findActiveUserBookings(userId) {
        return this.findAll({
            where: {
                userId,
                status: 'BOOKED'
            },
            order: { createdAt: 'DESC' }
        });
    }
};
exports.CarRepository = CarRepository;
exports.CarRepository = CarRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], CarRepository);
//# sourceMappingURL=car.repository.js.map