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
exports.HotelRepository = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const base_repository_1 = require("../../../libs/core/base/base.repository");
const typeorm_2 = require("typeorm");
const hotel_entity_1 = require("../entity/hotel.entity");
let HotelRepository = class HotelRepository extends base_repository_1.BaseRepository {
    constructor(entityManager) {
        super(entityManager.getRepository(hotel_entity_1.Hotel));
        this.entityManager = entityManager;
    }
    async findById(id) {
        return this.findOne({ where: { id } });
    }
    async findByCity(city) {
        return this.findAll({ where: { city } });
    }
    async findOneAndUpdateById(id, entity) {
        return this.findOneAndUpdate({ id }, entity);
    }
    async deleteById(id) {
        return this.delete({ id });
    }
    async findPaginatedByUser(userId, query) {
        const where = { userId };
        if (query.status) {
            where.status = query.status;
        }
        return this.findPaginated({
            page: query.page,
            size: query.size,
            order: query.order || 'desc',
            orderBy: query.orderBy || 'createdAt',
            ...query,
        }, {
            where,
        });
    }
};
exports.HotelRepository = HotelRepository;
exports.HotelRepository = HotelRepository = __decorate([
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], HotelRepository);
//# sourceMappingURL=hotels.repository.js.map