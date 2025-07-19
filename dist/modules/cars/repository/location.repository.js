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
exports.LocationRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const base_repository_1 = require("../../../libs/core/base/base.repository");
const location_entity_1 = require("../entity/location.entity");
let LocationRepository = class LocationRepository extends base_repository_1.BaseRepository {
    constructor(entityManager) {
        super(entityManager.getRepository(location_entity_1.LocationEntity));
        this.entityManager = entityManager;
    }
    async findByCountry(country) {
        return this.entityManager.find(location_entity_1.LocationEntity, {
            where: { country, isActive: true }
        });
    }
    async findByType(type) {
        return this.entityManager.find(location_entity_1.LocationEntity, {
            where: { type, isActive: true }
        });
    }
    async findByName(name) {
        return this.findOne({
            where: { name }
        });
    }
    async findOneAndUpdateById(id, entity) {
        return this.findOneAndUpdate({ id }, entity);
    }
    async deleteById(id) {
        return this.delete({ id });
    }
    async findById(id) {
        return this.findOne({ where: { id } });
    }
    async searchByTerm(country, searchTerm) {
        const result = await this.search(searchTerm, ['name', 'address'], 'location', 100, 1, { country, isActive: true });
        return result.data;
    }
    async findPaginatedByCountry(country, query) {
        return this.findPaginated({
            page: query.page,
            size: query.size,
            order: query.order || 'desc',
            orderBy: query.orderBy || 'createdAt',
            ...query,
        }, {
            where: {
                country,
                isActive: true
            },
        });
    }
};
exports.LocationRepository = LocationRepository;
exports.LocationRepository = LocationRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], LocationRepository);
//# sourceMappingURL=location.repository.js.map