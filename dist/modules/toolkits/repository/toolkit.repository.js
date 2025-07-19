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
exports.ToolkitRepository = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const base_repository_1 = require("../../../libs/core/base/base.repository");
const typeorm_2 = require("typeorm");
const toolkit_entity_1 = require("../entity/toolkit.entity");
let ToolkitRepository = class ToolkitRepository extends base_repository_1.BaseRepository {
    constructor(entityManager) {
        super(entityManager.getRepository(toolkit_entity_1.CountryToolkit));
        this.entityManager = entityManager;
    }
    async findById(id) {
        return this.findOne({ where: { id } });
    }
    async findByCountryCode(countryCode) {
        return this.findOne({ where: { countryCode } });
    }
    async findByCountry(country) {
        return this.findOne({ where: { country } });
    }
    async existByCountryCode(countryCode) {
        return this.exists({ countryCode });
    }
    async existByCountry(country) {
        return this.exists({ country });
    }
    async findOneAndUpdateById(id, data) {
        return this.findOneAndUpdate({ id }, data);
    }
    async deleteById(id) {
        return this.delete({ id });
    }
    async findPaginated(query) {
        return super.findPaginated({
            page: query.page,
            size: query.size,
            order: query.order || 'desc',
            orderBy: query.orderBy || 'createdAt',
            filter: query.filter,
            filterBy: query.filterBy,
            from: query.from,
            to: query.to,
        });
    }
};
exports.ToolkitRepository = ToolkitRepository;
exports.ToolkitRepository = ToolkitRepository = __decorate([
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], ToolkitRepository);
//# sourceMappingURL=toolkit.repository.js.map