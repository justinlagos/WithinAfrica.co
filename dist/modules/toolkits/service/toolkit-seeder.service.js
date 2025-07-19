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
var ToolkitSeederService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolkitSeederService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const redis_service_1 = require("../../../libs/common/middlewares/redis.service");
const toolkit_repository_1 = require("../repository/toolkit.repository");
const toolkit_data_populator_service_1 = require("./toolkit-data-populator.service");
let ToolkitSeederService = ToolkitSeederService_1 = class ToolkitSeederService {
    constructor(toolkitDataPopulator, redisService, configService, toolkitRepository) {
        this.toolkitDataPopulator = toolkitDataPopulator;
        this.redisService = redisService;
        this.configService = configService;
        this.toolkitRepository = toolkitRepository;
        this.logger = new common_1.Logger(ToolkitSeederService_1.name);
        this.countries = [
            { code: 'ZA', name: 'South Africa' },
            { code: 'NG', name: 'Nigeria' },
            { code: 'EG', name: 'Egypt' },
            { code: 'KE', name: 'Kenya' },
            { code: 'GH', name: 'Ghana' },
            { code: 'DZ', name: 'Algeria' },
            { code: 'MA', name: 'Morocco' },
            { code: 'ET', name: 'Ethiopia' },
            { code: 'TZ', name: 'Tanzania' },
            { code: 'UG', name: 'Uganda' },
            { code: 'SN', name: 'Senegal' },
            { code: 'CI', name: 'Ivory Coast' },
            { code: 'ZM', name: 'Zambia' },
            { code: 'ZW', name: 'Zimbabwe' },
            { code: 'BW', name: 'Botswana' },
            { code: 'NA', name: 'Namibia' },
            { code: 'MW', name: 'Malawi' },
            { code: 'RW', name: 'Rwanda' },
            { code: 'CM', name: 'Cameroon' },
            { code: 'SD', name: 'Sudan' },
        ];
        this.TOOLKIT_CACHE_PREFIX = 'toolkit:';
        this.CACHE_TTL = 86400 * 30;
    }
    async seedToolkitData() {
        this.logger.log('Starting toolkit seeding process for multiple countries');
        const concurrencyLimit = this.configService.get('TOOLKIT_SEEDER_CONCURRENCY', 2);
        for (let i = 0; i < this.countries.length; i += concurrencyLimit) {
            const batch = this.countries.slice(i, i + concurrencyLimit);
            this.logger.log(`Processing batch ${i / concurrencyLimit + 1} with ${batch.length} countries`);
            await Promise.all(batch.map(async (country) => {
                try {
                    const cacheKey = this.TOOLKIT_CACHE_PREFIX + country.code;
                    const cachedData = await this.redisService.get(cacheKey);
                    if (cachedData) {
                        this.logger.log(`Skipping ${country.name} (${country.code}) as it already exists in the cache.`);
                        return;
                    }
                    const existingToolkit = await this.toolkitRepository.existByCountry(country.name);
                    if (existingToolkit) {
                        this.logger.log(`Skipping ${country.name} (${country.code}) as it already exists in the database.`);
                        return;
                    }
                    const toolkit = await this.toolkitDataPopulator.populateCountryToolkit(country.code, country.name);
                    await this.toolkitRepository.save(toolkit);
                    await this.cacheToolkitData(country.code, toolkit);
                    this.logger.log(`Successfully seeded and cached toolkit for ${country.name} (${country.code})`);
                }
                catch (error) {
                    this.logger.error(`Failed to seed toolkit for ${country.name} (${country.code}): ${error.message}`, error.stack);
                }
            }));
            if (i + concurrencyLimit < this.countries.length) {
                const delayMs = this.configService.get('TOOLKIT_SEEDER_BATCH_DELAY_MS', 10000);
                this.logger.log(`Waiting ${delayMs}ms before processing next batch...`);
                await this.delay(delayMs);
            }
        }
        this.logger.log('Completed toolkit seeding process');
    }
    async cacheToolkitData(countryCode, toolkitData) {
        try {
            const cacheKey = this.TOOLKIT_CACHE_PREFIX + countryCode;
            await this.redisService.set(cacheKey, JSON.stringify(toolkitData), this.CACHE_TTL);
            if (toolkitData.sections && Array.isArray(toolkitData.sections)) {
                await Promise.all(toolkitData.sections.map(async (section) => {
                    const sectionCacheKey = `${this.TOOLKIT_CACHE_PREFIX}${countryCode}:section:${section.category}`;
                    await this.redisService.set(sectionCacheKey, JSON.stringify(section), this.CACHE_TTL);
                }));
            }
            this.logger.log(`Cached toolkit data for ${countryCode} in Redis`);
        }
        catch (error) {
            this.logger.error(`Error caching toolkit data for ${countryCode}: ${error.message}`);
        }
    }
    delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
};
exports.ToolkitSeederService = ToolkitSeederService;
exports.ToolkitSeederService = ToolkitSeederService = ToolkitSeederService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)()),
    __metadata("design:paramtypes", [toolkit_data_populator_service_1.ToolkitDataPopulator,
        redis_service_1.RedisService,
        config_1.ConfigService,
        toolkit_repository_1.ToolkitRepository])
], ToolkitSeederService);
//# sourceMappingURL=toolkit-seeder.service.js.map