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
exports.FlightOfferRepository = void 0;
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const flightOffer_entity_1 = require("../entity/flightOffer.entity");
const base_repository_1 = require("../../../libs/core/base/base.repository");
let FlightOfferRepository = class FlightOfferRepository extends base_repository_1.BaseRepository {
    constructor(em) {
        super(em.getRepository(flightOffer_entity_1.FlightOfferEntity));
        this.em = em;
    }
    async findBySearchSessionId(searchSessionId) {
        return this.findAll({ where: { searchSessionId } });
    }
    async findByOfferId(offerId) {
        return this.findOne({ where: { offerId } });
    }
    async saveMany(offers) {
        const saved = [];
        for (const p of offers) {
            saved.push(await this.save(p));
        }
        return saved;
    }
    async findBySessionAndOfferId(searchSessionId, offerId) {
        return this.findOne({ where: { searchSessionId, offerId } });
    }
};
exports.FlightOfferRepository = FlightOfferRepository;
exports.FlightOfferRepository = FlightOfferRepository = __decorate([
    __param(0, (0, typeorm_1.InjectEntityManager)()),
    __metadata("design:paramtypes", [typeorm_2.EntityManager])
], FlightOfferRepository);
//# sourceMappingURL=flightOffer.repo.js.map