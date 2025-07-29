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
var ExtraToolkitService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtraToolkitService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("axios");
const common_2 = require("../../../libs/common");
const african_countries_1 = require("../../../libs/common/countries/african-countries");
const util_1 = require("../../../libs/common/helpers/util");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const embassy_info_entity_1 = require("../entity/embassy-info.entity");
const countries_1 = require("../../../libs/common/countries/countries");
let ExtraToolkitService = ExtraToolkitService_1 = class ExtraToolkitService {
    getCountryNameFromCode(alpha2Code) {
        const match = countries_1.countries.find((c) => c.alpha2.toUpperCase() === alpha2Code.toUpperCase());
        return match?.name || alpha2Code;
    }
    constructor(configService, entityManager) {
        this.configService = configService;
        this.entityManager = entityManager;
        this.logger = new common_1.Logger(ExtraToolkitService_1.name);
    }
    async getTimezone(city, country) {
        try {
            const apiKey = this.configService.get('TIMEZONE_API_KEY');
            const location = country ? `${city},${country}` : city;
            const url = `http://api.weatherapi.com/v1/timezone.json?key=${apiKey}&q=${location}`;
            const { data } = await axios_1.default.get(url);
            return {
                city: data.location.name,
                country: data.location.country,
                timezone: data.location.tz_id,
                localtime: data.location.localtime,
                offset: data.location.utc_offset,
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async convertCurrency(from, to, amount) {
        try {
            const safeFrom = from.trim().toUpperCase();
            const safeTo = to.trim().toUpperCase();
            const safeAmount = Number(amount);
            if (!safeFrom || !safeTo || isNaN(safeAmount) || safeAmount <= 0) {
                throw new Error('Invalid currency conversion input');
            }
            const resolvedFrom = util_1.countryToCurrencyMap[safeFrom] || safeFrom;
            const resolvedTo = util_1.countryToCurrencyMap[safeTo] || safeTo;
            const apiKey = this.configService.get('EXCHANGEHOST_API_KEY');
            const url = `https://api.apilayer.com/exchangerates_data/convert?from=${resolvedFrom}&to=${resolvedTo}&amount=${safeAmount}`;
            this.logger.log(`Converting ${safeAmount} from ${resolvedFrom} to ${resolvedTo} via Premium ExchangeRate API`);
            const { data } = await axios_1.default.get(url, {
                headers: {
                    apikey: apiKey,
                },
            });
            if (!data?.result) {
                throw new Error('Exchange rate API returned no result');
            }
            return {
                from: resolvedFrom,
                to: resolvedTo,
                originalAmount: safeAmount,
                convertedAmount: data.result,
                rate: data.info?.rate,
                date: data.date,
                provider: 'ExchangeRate.host (premium)',
            };
        }
        catch (error) {
            this.logger.error('Currency conversion failed', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getBudgetEstimate(params) {
        try {
            console.log('Calculating budget estimate with params:', params);
            const region = (0, util_1.getRegionFromCountryCode)(params.country);
            if (!region || region === 'Unknown') {
                throw new common_1.BadRequestException(`Unsupported country code: ${params.country}`);
            }
            console.log('Resolved region:', region);
            if (params.days <= 0 || params.people <= 0) {
                throw new common_1.BadRequestException('Days and people must be greater than zero');
            }
            if (!Object.values(common_2.TravelStyle).includes(params.style)) {
                throw new common_1.BadRequestException(`Unsupported travel style: ${params.style}`);
            }
            const costMatrix = {
                Africa: { budget: 30, mid: 60, luxury: 120 },
                Europe: { budget: 50, mid: 100, luxury: 200 },
                Asia: { budget: 40, mid: 80, luxury: 160 },
                'North America': { budget: 70, mid: 130, luxury: 300 },
                'South America': { budget: 35, mid: 75, luxury: 140 },
                Oceania: { budget: 60, mid: 110, luxury: 220 },
            };
            console.log('Cost matrix:', costMatrix);
            console.log('Selected region:', region);
            console.log('Selected style:', params.style);
            const dailyCost = costMatrix[region]?.[params.style];
            if (!dailyCost) {
                throw new Error(`Unsupported region or style: ${region} / ${params.style}`);
            }
            return {
                region,
                country: params.country,
                days: params.days,
                people: params.people,
                travelStyle: params.style,
                dailyCost,
                estimatedTotal: dailyCost * params.days * params.people,
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getWeatherForCities(city1, city2, country) {
        try {
            const cities = [city1, city2].filter(Boolean);
            if (cities.length === 0) {
                throw new common_1.BadRequestException('At least one city must be provided');
            }
            const apiKey = this.configService.get('WEATHER_API_KEY');
            const queries = cities.map((city) => country ? `${city},${country}` : city);
            const results = await Promise.all(queries.map(async (query) => {
                const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}`;
                const { data } = await axios_1.default.get(url);
                return {
                    city: data.location.name,
                    country: data.location.country,
                    temperature: data.current.temp_c,
                    condition: data.current.condition.text,
                    icon: data.current.condition.icon,
                    localtime: data.location.localtime,
                    windKph: data.current.wind_kph,
                    windDir: data.current.wind_dir,
                    humidity: data.current.humidity,
                    visibilityKm: data.current.vis_km,
                };
            }));
            return results;
        }
        catch (error) {
            this.logger.error('Weather fetch failed', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getConvertedBudgetPerDay(params) {
        try {
            const { passportCountryCode, destinationCountryCode, people = 0, } = params;
            const passportCode = (0, util_1.resolveCountryCode)(passportCountryCode);
            const destinationCode = (0, util_1.resolveCountryCode)(destinationCountryCode);
            if (!passportCode || !destinationCode) {
                throw new Error(`Invalid country input: ${passportCountryCode} / ${destinationCountryCode}`);
            }
            const destinationMeta = util_1.countryMetaMap[destinationCode.toUpperCase()];
            if (!destinationMeta) {
                throw new Error(`Unsupported destination country: ${destinationCode}`);
            }
            const destinationCurrency = util_1.countryToCurrencyMap[destinationCode];
            const passportCurrency = util_1.countryToCurrencyMap[passportCode];
            if (!destinationCurrency || !passportCurrency) {
                throw new Error(`Missing currency mapping for one of the countries`);
            }
            const styleKeys = [
                common_2.TravelStyle.BUDGET,
                common_2.TravelStyle.MID,
                common_2.TravelStyle.LUXURY,
            ];
            const results = [];
            for (const style of styleKeys) {
                const key = style.toLowerCase();
                const originalDaily = destinationMeta.costs[key];
                const conversion = await this.convertCurrency(destinationCurrency, passportCurrency, originalDaily);
                results.push({
                    travelStyle: style,
                    originalDailyCost: `${originalDaily} ${destinationCurrency}`,
                    convertedDailyCost: `${conversion.convertedAmount.toFixed(2)} ${passportCurrency}`,
                    totalForPeople: people > 0
                        ? `${(conversion.convertedAmount * people).toFixed(2)} ${passportCurrency}`
                        : null,
                    rate: conversion.rate,
                });
            }
            return {
                input: {
                    passportInput: passportCountryCode,
                    destinationInput: destinationCountryCode,
                },
                passportCountry: passportCode,
                destinationCountry: destinationMeta.name,
                currency: passportCurrency,
                people,
                pricingPerDay: results,
                provider: 'ExchangeRate.host (premium)',
            };
        }
        catch (error) {
            this.logger.error('Budget per day conversion failed', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getTravelMeta(destinationInput, passportInput) {
        try {
            const resolveCountry = (input) => {
                const code = input.trim().toUpperCase();
                const name = input.trim().toLowerCase();
                return african_countries_1.africanCountries.find((c) => c.code === code ||
                    c.alpha2 === code ||
                    c.alpha3 === code ||
                    c.name.toLowerCase() === name);
            };
            const destination = resolveCountry(destinationInput);
            const passport = passportInput ? resolveCountry(passportInput) : null;
            const enrich = (country) => ({
                ...country,
                capital: country.capital,
                currencyCode: country.currency,
                currencySymbol: country.currencySymbol || country.currency,
                topCities: [country.capital],
                travelMeta: util_1.travelMetaMap[country.alpha2] || {
                    name: country.name,
                    bestTime: 'Year-round',
                    climate: 'Varies by region',
                    drySeason: 'N/A',
                    rainySeason: 'N/A',
                    costOfLiving: {
                        level: 'Moderate',
                        hotel: null,
                        meal: null,
                        transport: null,
                        activities: null,
                    },
                },
            });
            return {
                destination: enrich(destination),
                passport: passport
                    ? { code: passport.code, name: passport.name }
                    : null,
            };
        }
        catch (error) {
            this.logger.error('Travel meta lookup failed', error);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getEmbassyDetails(passport, destination) {
        const passportCode = (0, util_1.resolveCountryCode)(passport);
        const destinationCode = (0, util_1.resolveCountryCode)(destination);
        const passportName = this.getCountryNameFromCode(passportCode);
        const destinationName = this.getCountryNameFromCode(destinationCode);
        this.logger.debug(`Input => passport: ${passport}, destination: ${destination}`);
        this.logger.debug(`Resolved => passportCode: ${passportCode}, destinationCode: ${destinationCode}`);
        try {
            if (!passportCode || !destinationCode) {
                throw new common_1.BadRequestException('Invalid passport or destination country');
            }
            const existing = await this.entityManager.findOne(embassy_info_entity_1.EmbassyInfo, {
                where: {
                    passportCountry: passportCode,
                    destinationCountry: destinationCode,
                },
            });
            if (existing)
                return existing;
            const existencePrompt = `
  Answer strictly in JSON. Is there an official embassy of ${destinationName} (${destinationCode}) located in ${passportName} (${passportCode})?
  Return ONLY:
  { "answer": "yes" }
  or
  { "answer": "no" }
  If unsure or no data, return { "answer": "no" }. No commentary.
  `;
            const existenceResponse = await axios_1.default.post('https://api.openai.com/v1/chat/completions', {
                model: 'gpt-4-turbo',
                messages: [{ role: 'user', content: existencePrompt }],
                temperature: 0.0,
            }, {
                headers: {
                    Authorization: `Bearer ${this.configService.get('OPENAI_API_KEY')}`,
                    'Content-Type': 'application/json',
                },
            });
            const existenceRaw = existenceResponse.data.choices?.[0]?.message?.content || '{}';
            const existenceParsed = JSON.parse(existenceRaw.replace(/```json|```/gi, '').trim());
            this.logger.debug(`GPT embassy existence check response: ${JSON.stringify(existenceParsed)}`);
            this.logger.debug(`Embassy existence answer: ${existenceParsed.answer}`);
            if (!['yes', 'no'].includes(existenceParsed.answer?.toLowerCase?.())) {
                this.logger.warn(`Unexpected GPT answer: ${JSON.stringify(existenceParsed)} — aborting`);
                throw new Error('GPT did not return a valid embassy existence answer.');
            }
            if (existenceParsed.answer?.toLowerCase() === 'no') {
                this.logger.warn(`[GPT Warning] Embassy marked as "no" for ${destinationName} in ${passportName}. Caching placeholder.`);
                const placeholder = this.entityManager.create(embassy_info_entity_1.EmbassyInfo, {
                    passportCountry: passportCode,
                    destinationCountry: destinationCode,
                    embassy: 'Not available',
                    location: 'Not available',
                    phone: {
                        main: 'Not available',
                        emergency: null,
                    },
                    email: 'Not available',
                    businessHours: 'Not available',
                });
                return await this.entityManager.save(placeholder);
            }
            this.logger.log(`[Embassy Check] → Embassy exists. Fetching detailed info for ${destinationName} in ${passportName}...`);
            const detailsPrompt = `
  You are an embassy assistant. Provide information about the embassy of ${destinationName} located in ${passportName}.
  
  Return ONLY a valid JSON object:
  {
    "embassy": "Embassy of ${destinationName} in ${passportName}",
    "location": "official physical address",
    "phone": {
      "main": "official main line",
      "emergency": "emergency contact or null"
    },
    "email": "official email address",
    "businessHours": "e.g. Monday to Friday, 9:00 AM – 5:00 PM"
  }
  No commentary, no placeholders, no assumptions.
  `;
            const detailsResponse = await axios_1.default.post('https://api.openai.com/v1/chat/completions', {
                model: 'gpt-4-turbo',
                messages: [{ role: 'user', content: detailsPrompt }],
                temperature: 0.1,
            }, {
                headers: {
                    Authorization: `Bearer ${this.configService.get('OPENAI_API_KEY')}`,
                    'Content-Type': 'application/json',
                },
            });
            const content = detailsResponse.data.choices?.[0]?.message?.content;
            this.logger.debug(`GPT detailed embassy response: ${content}`);
            const cleanJson = content.replace(/```json|```/gi, '').trim();
            const parsed = JSON.parse(cleanJson);
            const newEntry = this.entityManager.create(embassy_info_entity_1.EmbassyInfo, {
                passportCountry: passportCode,
                destinationCountry: destinationCode,
                embassy: parsed.embassy,
                location: parsed.location,
                phone: parsed.phone,
                email: parsed.email,
                businessHours: parsed.businessHours,
            });
            return await this.entityManager.save(newEntry);
        }
        catch (error) {
            this.logger.error('Embassy info fetch/save failed', error?.message || error);
            return {
                passportCountry: passportCode,
                destinationCountry: destinationCode,
                embassy: 'Not available',
                error: 'Embassy details unavailable',
            };
        }
    }
};
exports.ExtraToolkitService = ExtraToolkitService;
exports.ExtraToolkitService = ExtraToolkitService = ExtraToolkitService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_2.InjectEntityManager)()),
    __metadata("design:paramtypes", [config_1.ConfigService,
        typeorm_1.EntityManager])
], ExtraToolkitService);
//# sourceMappingURL=extra-toolkit.service.js.map