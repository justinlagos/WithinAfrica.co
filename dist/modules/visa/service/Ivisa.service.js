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
var RapidApiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RapidApiService = void 0;
const common_1 = require("@nestjs/common");
let RapidApiService = RapidApiService_1 = class RapidApiService {
    constructor(axiosClient) {
        this.axiosClient = axiosClient;
        this.logger = new common_1.Logger(RapidApiService_1.name);
    }
    async checkEligibility(nationality, destination, purpose) {
        try {
            const response = await this.axiosClient.get('/visa-requirements', {
                params: { fromCountry: nationality, toCountry: destination },
            });
            return this.transformEligibilityResponse(response.data, purpose);
        }
        catch (error) {
            this.logger.error('RapidAPI check eligibility failed', error);
            throw error;
        }
    }
    async getVisaFees(nationality, destination, visaType) {
        try {
            const response = await this.axiosClient.get('/fee-calculator', {
                params: { nationality, destination, type: visaType },
            });
            return response.data;
        }
        catch (error) {
            this.logger.error('RapidAPI get visa fees failed', error);
            throw error;
        }
    }
    async getProcessingTime(destination, visaType) {
        try {
            const response = await this.axiosClient.get('/processing-duration', {
                params: { country: destination, type: visaType },
            });
            return response.data;
        }
        catch (error) {
            this.logger.error('RapidAPI get processing time failed', error);
            throw error;
        }
    }
    transformEligibilityResponse(data, purpose) {
        let eligible = false;
        let visaType = null;
        let eVisaAvailable = false;
        let requirements = [];
        try {
            if (data.visa_required === false) {
                eligible = true;
                visaType = 'VISA_FREE';
            }
            else {
                eligible = true;
                eVisaAvailable = data.e_visa_available === true;
                visaType = eVisaAvailable ? 'E_VISA' : 'STANDARD_VISA';
                if (data.requirements) {
                    requirements = data.requirements.map((req) => ({
                        title: req.title || 'Requirement',
                        description: req.description || '',
                        documentType: req.document_type || [],
                        more: req.details || [],
                    }));
                }
            }
        }
        catch (error) {
            this.logger.error('Error transforming RapidAPI response', error);
        }
        return {
            eligible,
            visaType,
            eVisaAvailable,
            requirements,
        };
    }
};
exports.RapidApiService = RapidApiService;
exports.RapidApiService = RapidApiService = RapidApiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('FALLBACK_CLIENT')),
    __metadata("design:paramtypes", [Function])
], RapidApiService);
//# sourceMappingURL=Ivisa.service.js.map