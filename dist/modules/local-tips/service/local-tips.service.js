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
var LocalTipsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTipsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const dayjs = require("dayjs");
const countries_1 = require("../../../libs/common/countries/countries");
const util_1 = require("../../../libs/common/helpers/util");
const openai_service_1 = require("../../openai/service/openai.service");
const local_tips_repository_1 = require("../repository/local-tips.repository");
let LocalTipsService = LocalTipsService_1 = class LocalTipsService {
    constructor(repository, openAiService, configService) {
        this.repository = repository;
        this.openAiService = openAiService;
        this.configService = configService;
        this.logger = new common_1.Logger(LocalTipsService_1.name);
        this.refreshDays =
            this.configService.get('localTips.refreshDays') || 60;
    }
    async getByCountryCode(input, forceRefresh = false) {
        const normalized = input.trim().toLowerCase();
        const code = countries_1.countryNameToCodeMap[normalized] || input.toUpperCase();
        const fullName = countries_1.countries.find((c) => c.code === code)?.name || input;
        this.logger.log(`[getByCountryCode] → Started for input: "${input}", resolved code: ${code}`);
        try {
            const fields = [
                'safety',
                'foodNotes',
                'transport',
                'communication',
                'customs',
            ];
            const found = await this.repository.findByCountryCode(code);
            if (found) {
                let updated = false;
                for (const field of fields) {
                    const value = found[field];
                    const needsRegeneration = !value ||
                        Object.values(value).some((val) => !val ||
                            val.trim().toLowerCase().includes('no information') ||
                            val.trim().toLowerCase().includes('unavailable'));
                    if (needsRegeneration) {
                        this.logger.warn(`[getByCountryCode] → Incomplete or invalid ${field} for ${code}, regenerating...`);
                        found[field] = await this.getFieldFromGPT(fullName, field);
                        updated = true;
                    }
                }
                const isStale = dayjs().diff(dayjs(found.updatedAt), 'day') >= this.refreshDays;
                if (forceRefresh || isStale) {
                    this.logger.warn(`[getByCountryCode] → Record is stale or force-refresh active for ${code}`);
                    for (const field of fields) {
                        found[field] = await this.getFieldFromGPT(fullName, field);
                    }
                    found.updatedAt = new Date();
                    return await this.repository.save(found);
                }
                if (updated) {
                    found.updatedAt = new Date();
                    return await this.repository.save(found);
                }
                this.logger.log(`[getByCountryCode] → Returning complete cached record for ${code}`);
                return found;
            }
            this.logger.warn(`[getByCountryCode] → No existing record for ${code}, generating via GPT`);
            const data = { countryCode: code };
            for (const field of fields) {
                data[field] = await this.getFieldFromGPT(fullName, field);
            }
            const created = this.repository.create(data);
            const saved = await this.repository.save(created);
            this.logger.log(`[getByCountryCode] → GPT data generated and saved for ${code}`);
            return saved;
        }
        catch (error) {
            this.logger.error(`[getByCountryCode] → Failed for ${input} (${code}): ${error.message}`);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getFieldFromGPT(countryFullName, type) {
        this.logger.log(`[getFieldFromGPT] → Generating ${type} for ${countryFullName}`);
        const prompts = {
            safety: [
                `List general travel safety tips for tourists visiting ${countryFullName}, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
                `List important safety notices or alerts tourists should know about ${countryFullName}, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
            ],
            foodNotes: [
                `What are must-try local foods in ${countryFullName}?, just 3 lines and be brief also dont be too harsh just be moderate and fair`,
                `Any dining tips or food safety info for tourists visiting ${countryFullName}?, just 3 lines and be brief also dont be too harsh just be moderate and fair`,
            ],
            transport: [
                `Describe the best ways to get around in ${countryFullName} for tourists, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
                `List transport options in ${countryFullName} and when to use them cautiously, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
            ],
            communication: [
                `How can tourists stay connected in ${countryFullName}? Mention SIM cards, providers, and internet access. Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
                `Which mobile networks offer best coverage in ${countryFullName}? Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
                `What are the common challenges tourists face with connectivity in ${countryFullName}? Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
            ],
            customs: [
                `Summarize customs and etiquette for tourists visiting ${countryFullName}, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
                `What cultural practices or etiquette should visitors know about ${countryFullName}? Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
            ],
        };
        try {
            const answers = await Promise.all(prompts[type].map(async (prompt, index) => {
                const res = await this.openAiService.askChatGPT(prompt);
                this.logger.debug(`[getFieldFromGPT] → Prompt #${index + 1} complete`);
                return res;
            }));
            const structured = prompts[type].reduce((acc, _, index) => {
                acc[`section${index + 1}`] = answers[index];
                return acc;
            }, {});
            this.logger.log(`[getFieldFromGPT] → ${type} structured data generated for ${countryFullName}`);
            return structured;
        }
        catch (error) {
            this.logger.error(`[getFieldFromGPT] → Failed to generate ${type} for ${countryFullName}: ${error.message}`);
            return {
                section1: 'Information currently unavailable.',
            };
        }
    }
    async regenerateFieldIfInvalid(code, field, current, fullName) {
        const needsRegeneration = !current ||
            Object.values(current).some((val) => !val ||
                val.trim().toLowerCase().includes('no information') ||
                val.trim().toLowerCase().includes('unavailable'));
        if (needsRegeneration) {
            this.logger.warn(`[regenerateFieldIfInvalid] → Regenerating ${field} for ${code}`);
            const newValue = await this.getFieldFromGPT(fullName, field);
            const record = await this.repository.findByCountryCode(code);
            record[field] = newValue;
            record.updatedAt = new Date();
            await this.repository.save(record);
            return newValue;
        }
        return current;
    }
};
exports.LocalTipsService = LocalTipsService;
exports.LocalTipsService = LocalTipsService = LocalTipsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [local_tips_repository_1.LocalTipsRepository,
        openai_service_1.OpenAiService,
        config_1.ConfigService])
], LocalTipsService);
//# sourceMappingURL=local-tips.service.js.map