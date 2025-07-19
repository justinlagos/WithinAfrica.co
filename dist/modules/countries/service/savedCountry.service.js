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
var SavedCountryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SavedCountryService = void 0;
const common_1 = require("@nestjs/common");
const savedCountry_repository_1 = require("../repository/savedCountry.repository");
const util_1 = require("../../../libs/common/helpers/util");
const african_countries_1 = require("../../../libs/common/countries/african-countries");
let SavedCountryService = SavedCountryService_1 = class SavedCountryService {
    constructor() {
        this.logger = new common_1.Logger(SavedCountryService_1.name);
    }
    async saveCountry(saveCountryDto, user) {
        try {
            const existingSavedCountry = await this.savedCountryRepository.findOne({
                where: {
                    countryCode: saveCountryDto.countryCode,
                    userId: user.id,
                },
            });
            if (existingSavedCountry) {
                throw new common_1.ConflictException('Country is already saved');
            }
            const countryDetails = african_countries_1.africanCountries.find((country) => country.code === saveCountryDto.countryCode ||
                country.alpha2 === saveCountryDto.countryCode ||
                country.alpha3 === saveCountryDto.countryCode);
            if (!countryDetails) {
                throw new common_1.NotFoundException(`Country with code ${saveCountryDto.countryCode} not found`);
            }
            const metadata = {
                countryNames: countryDetails?.countryNames,
                regions: countryDetails?.regions,
                states: countryDetails?.states,
                alpha2: countryDetails?.alpha2,
                alpha3: countryDetails?.alpha3,
                status: countryDetails?.status,
                numeric: countryDetails?.numeric,
                officialName: countryDetails?.officialName,
                nativeName: countryDetails?.nativeName,
                currencies: countryDetails?.currencies,
                currencyName: countryDetails?.currencyName,
                currency: countryDetails?.currency,
                currencySymbol: countryDetails?.currencySymbol,
                languages: countryDetails?.languages,
                capital: countryDetails?.capital,
                subregion: countryDetails?.subregion,
                continent: countryDetails?.continent,
                latitude: countryDetails?.latitude,
                longitude: countryDetails?.longitude,
                latlng: countryDetails?.latlng,
                area: countryDetails?.area,
                population: countryDetails?.population,
                countryCallingCodes: countryDetails?.countryCallingCodes,
                ioc: countryDetails?.ioc,
                borders: countryDetails?.borders,
                timezones: countryDetails?.timezones,
                tld: countryDetails?.tld,
                unMember: countryDetails?.unMember,
                independent: countryDetails?.independent,
                landlocked: countryDetails?.landlocked,
                region: countryDetails?.region,
                flag: countryDetails?.emoji,
                wikiLink: `https://en.wikipedia.org/wiki/${countryDetails.name.replace(/\s+/g, '_')}`,
                populationDensity: countryDetails?.population
                    ? (countryDetails?.area / countryDetails?.population).toFixed(2)
                    : 'N/A',
            };
            const savedCountry = this.savedCountryRepository.create({
                countryName: countryDetails.name,
                countryCode: countryDetails.code,
                region: countryDetails.region,
                flagUrl: `https://flagcdn.com/w80/${countryDetails.code.toLowerCase()}.png`,
                description: `${countryDetails.name} - ${countryDetails.officialName}`,
                metadata: metadata,
                userId: user.id,
                savedAt: new Date(),
            });
            const result = await this.savedCountryRepository.save(savedCountry);
            return result;
        }
        catch (error) {
            this.logger.error('Error saving country:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getUserSavedCountries(user) {
        try {
            const savedCountries = await this.savedCountryRepository.findUserSavedCountries(user.id);
            const totalCount = await this.savedCountryRepository.countUserSavedCountries(user.id);
            return {
                savedCountries,
                totalCount,
            };
        }
        catch (error) {
            this.logger.error('Error fetching saved countries:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async removeSavedCountry(countryCode, user) {
        try {
            const savedCountry = await this.savedCountryRepository.findByCountryAndUser(countryCode, user.id);
            if (!savedCountry) {
                throw new Error('Saved country not found');
            }
            const result = await this.savedCountryRepository.deleteSavedCountry(countryCode, user.id);
            if (!result.status) {
                throw new Error('Failed to remove saved country');
            }
            return { message: 'Country removed from saved list successfully' };
        }
        catch (error) {
            this.logger.error('Error removing saved country:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async checkIfCountryIsSaved(countryCode, user) {
        try {
            const savedCountry = await this.savedCountryRepository.findByCountryAndUser(countryCode, user.id);
            return {
                isSaved: !!savedCountry,
                savedAt: savedCountry?.savedAt || null,
            };
        }
        catch (error) {
            this.logger.error('Error checking if country is saved:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getSavedCountryDetails(countryCode, user) {
        try {
            const savedCountry = await this.savedCountryRepository.findByCountryAndUser(countryCode, user.id);
            if (!savedCountry) {
                throw new Error('Saved country not found');
            }
            return savedCountry;
        }
        catch (error) {
            this.logger.error('Error fetching saved country details:', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.SavedCountryService = SavedCountryService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", savedCountry_repository_1.SavedCountryRepository)
], SavedCountryService.prototype, "savedCountryRepository", void 0);
exports.SavedCountryService = SavedCountryService = SavedCountryService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], SavedCountryService);
//# sourceMappingURL=savedCountry.service.js.map