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
var OpenAiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenAiService = void 0;
const common_1 = require("@nestjs/common");
const util_1 = require("../../../libs/common/helpers/util");
let OpenAiService = OpenAiService_1 = class OpenAiService {
    constructor(primaryClient, fallbackClient) {
        this.primaryClient = primaryClient;
        this.fallbackClient = fallbackClient;
        this.logger = new common_1.Logger(OpenAiService_1.name);
    }
    async askChatGPT(prompt) {
        this.logger.log(`[askChatGPT] → Prompting with: ${prompt}`);
        try {
            const response = await this.primaryClient.post('/chat/completions', {
                model: 'gpt-4',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.7,
            });
            const reply = response.data?.choices?.[0]?.message?.content ?? 'No response';
            this.logger.log(`[askChatGPT] → Response received from PRIMARY`);
            return reply;
        }
        catch (primaryError) {
            this.logger.warn(`[askChatGPT] → Primary failed: ${primaryError?.response?.data?.error?.message || primaryError.message}`);
            try {
                const response = await this.fallbackClient.post('/chat/completions', {
                    model: 'gpt-3.5-turbo',
                    messages: [{ role: 'user', content: prompt }],
                    temperature: 0.7,
                });
                const reply = response.data?.choices?.[0]?.message?.content ??
                    'No fallback response';
                this.logger.log(`[askChatGPT] → Response received from FALLBACK`);
                return reply;
            }
            catch (fallbackError) {
                this.logger.error(`[askChatGPT] → Fallback also failed: ${fallbackError?.response?.data?.error?.message || fallbackError.message}`);
                (0, util_1.handleErrorCatch)(fallbackError);
                return 'An error occurred while generating response.';
            }
        }
    }
};
exports.OpenAiService = OpenAiService;
exports.OpenAiService = OpenAiService = OpenAiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('OPEN_AI_PRIMARY_CLIENT')),
    __param(1, (0, common_1.Inject)('OPEN_AI_BACKUP_CLIENT')),
    __metadata("design:paramtypes", [Function, Function])
], OpenAiService);
//# sourceMappingURL=openai.service.js.map