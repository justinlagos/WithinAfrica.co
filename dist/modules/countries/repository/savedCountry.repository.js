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
exports.SavedCountryRepository = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const base_repository_1 = require("../../../libs/core/base/base.repository");
const typeorm_2 = require("typeorm");
const saved_countries_entity_1 = require("../entity/saved-countries.entity");
let SavedCountryRepository = class SavedCountryRepository extends base_repository_1.BaseRepository {
    constructor(entityManager) {
        super(entityManager.getRepository(saved_countries_entity_1.SavedCountry));
        this.entityManager = entityManager;
    }
    async findUserSavedCountries(userId) {
        return this.findAll({
            where: { userId },
            order: { savedAt: 'DESC' },
        });
    }
    async findByCountryAndUser(countryCode, userId) {
        return this.findOne({
            where: { countryCode, userId },
        });
    }
    async deleteSavedCountry(countryCode, userId) {
        return this.delete({ countryCode, userId });
    }
    async countUserSavedCountries(userId) {
        return this.count({
            where: { userId },
        });
    }
};
exports.SavedCountryRepository = SavedCountryRepository;
exports.SavedCountryRepository = SavedCountryRepository = __decorate([
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], SavedCountryRepository);
//# sourceMappingURL=savedCountry.repository.js.map