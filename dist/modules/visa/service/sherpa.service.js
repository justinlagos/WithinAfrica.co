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
var SherpaApiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SherpaApiService = void 0;
const config_1 = require("../../../config");
const common_1 = require("@nestjs/common");
let SherpaApiService = SherpaApiService_1 = class SherpaApiService {
    constructor(axiosClient) {
        this.axiosClient = axiosClient;
        this.logger = new common_1.Logger(SherpaApiService_1.name);
    }
    async checkEligibility(nationality, destination, purpose, origin, type, currency, locale) {
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        try {
            const payload = {
                data: {
                    type: 'TRIP',
                    attributes: {
                        traveller: {
                            passports: [nationality],
                            travelPurposes: [purpose.toUpperCase()],
                        },
                        locale: locale || 'en-US',
                        currency: currency || 'USD',
                        travelNodes: [
                            {
                                type: 'ORIGIN',
                                departure: {
                                    date: formattedDate,
                                    time: '00:00',
                                },
                                locationCode: origin || nationality,
                            },
                            {
                                type: 'DESTINATION',
                                arrival: {
                                    date: formattedDate,
                                    time: '00:00',
                                },
                                locationCode: destination,
                            },
                        ],
                    },
                },
            };
            this.logger.debug('Sending request to Sherpa API:', {
                url: '/v3/trips',
                payload: JSON.stringify(payload),
                params: {
                    include: 'restriction,procedure',
                    key: config_1.Config.SHERPA_API_KEY,
                    affiliateId: 'sherpa',
                },
            });
            const response = await this.axiosClient.post('/v3/trips', payload, {
                params: {
                    include: 'restriction,procedure',
                    key: config_1.Config.SHERPA_API_KEY,
                    affiliateId: 'sherpa',
                },
            });
            console.log(response.data);
            this.logger.debug('Sherpa API response received:', {
                status: response.status,
                statusText: response.statusText,
                headers: response.headers,
            });
            return this.extractVisaRequirements(response.data);
        }
        catch (error) {
            this.logger.error('Sherpa API check eligibility failed', error);
            if (error.response?.data) {
                this.logger.error('Error response data:', JSON.stringify(error.response.data, null, 2));
            }
            throw error;
        }
    }
    async getVisaRequirements(nationality, destination, purpose = 'TOURISM') {
        try {
            const eligibilityData = await this.checkEligibility(nationality, destination, purpose);
            return {
                nationality,
                destination,
                requirements: eligibilityData.requirements || [],
                additionalRequirements: eligibilityData.additionalRequirements || [],
                visaType: eligibilityData.visaType,
                eligible: eligibilityData.eligible,
                headline: eligibilityData.travelInfo?.headline || '',
            };
        }
        catch (error) {
            this.logger.error('Sherpa API get visa requirements failed', error);
            throw error;
        }
    }
    async getVisaFees(nationality, destination, visaType) {
        try {
            const requirementsData = await this.getVisaRequirements(nationality, destination);
            const feeInfo = this.extractFeeInformation(requirementsData);
            return {
                nationality,
                destination,
                visaType,
                fees: feeInfo,
            };
        }
        catch (error) {
            this.logger.error('Sherpa API get visa fees failed', error);
            throw error;
        }
    }
    extractFeeInformation(requirementsData) {
        const allRequirements = [
            ...(requirementsData.requirements || []),
            ...(requirementsData.additionalRequirements || []),
        ];
        const feeRequirement = allRequirements.find((req) => (req.description &&
            (req.description.toLowerCase().includes('fee') ||
                req.description.toLowerCase().includes('cost') ||
                req.description.toLowerCase().includes('price'))) ||
            (req.title &&
                (req.title.toLowerCase().includes('fee') ||
                    req.title.toLowerCase().includes('cost') ||
                    req.title.toLowerCase().includes('price'))));
        if (feeRequirement) {
            return {
                description: feeRequirement.description,
                details: feeRequirement.more || [],
                sources: feeRequirement.sources || [],
            };
        }
        return {
            description: 'Fee information not available. Please check with the embassy or consulate for current fees.',
            details: [
                'Visa fees vary by nationality, visa type, and processing time.',
                'Additional service fees may apply when using visa agencies or consular services.',
            ],
            estimated: {
                standard: { amount: 80, currency: 'EUR' },
                express: { amount: 120, currency: 'EUR' },
            },
            disclaimer: 'The estimated fees are approximate and may not reflect current pricing.',
        };
    }
    async getProcessingTime(destination, visaType) {
        try {
            const eligibilityData = await this.checkEligibility('USA', destination, 'TOURISM');
            console.log('Eligibility Data for Processing Time:', JSON.stringify(eligibilityData, null, 2));
            const processingTimeInfo = this.extractProcessingTimeInfo(eligibilityData.requirements, eligibilityData.additionalRequirements);
            return {
                destination,
                processingTimes: processingTimeInfo,
            };
        }
        catch (error) {
            this.logger.error('Sherpa API get processing time failed', error);
            throw error;
        }
    }
    extractProcessingTimeInfo(requirements = [], additionalRequirements = []) {
        const allRequirements = [...requirements, ...additionalRequirements];
        const processingReq = allRequirements.find((req) => (req.description &&
            (req.description.toLowerCase().includes('processing time') ||
                req.description.toLowerCase().includes('waiting time') ||
                req.description.toLowerCase().includes('processing period'))) ||
            (req.title &&
                (req.title.toLowerCase().includes('processing time') ||
                    req.title.toLowerCase().includes('waiting time'))));
        if (processingReq) {
            return {
                description: processingReq.description,
                details: processingReq.more || [],
                sources: processingReq.sources || [],
            };
        }
        return {
            description: 'Processing time information not available. Please check with the embassy or consulate for current processing times.',
            details: [
                'Visa processing times vary by nationality, visa type, and time of year.',
                'Processing may take longer during peak travel seasons.',
            ],
            estimated: {
                standard: '10-15 business days',
                express: '3-5 business days',
                urgent: '24-48 hours (if available)',
            },
            disclaimer: 'The estimated processing times are approximate and may not reflect current wait times.',
        };
    }
    extractVisaRequirements(sherpaResponse) {
        let result = {
            eligible: false,
            visaType: null,
            eVisaAvailable: false,
            requirements: [],
            additionalRequirements: [],
        };
        try {
            const data = sherpaResponse.data;
            const visaInfoGroup = data.attributes.informationGroups.find((group) => group.name === 'Visa Requirements');
            if (visaInfoGroup) {
                const destGrouping = visaInfoGroup.groupings.find((g) => g.name === data.attributes.travelNodes[1].locationName);
                if (destGrouping) {
                    if (destGrouping.enforcement === 'NOT_REQUIRED') {
                        result.eligible = true;
                        result.visaType = 'VISA_FREE';
                    }
                    else {
                        const visaProcIds = destGrouping.data.map((d) => d.id);
                        const visaProcs = sherpaResponse.included.filter((inc) => visaProcIds.includes(inc.id) && inc.type === 'PROCEDURE');
                        if (visaProcs.length > 0) {
                            result.eligible = true;
                            const eVisaProcs = visaProcs.filter((p) => p.attributes.documentTypes &&
                                p.attributes.documentTypes.includes('E_VISA'));
                            result.eVisaAvailable = eVisaProcs.length > 0;
                            result.visaType = result.eVisaAvailable
                                ? 'E_VISA'
                                : 'STANDARD_VISA';
                            result.requirements = visaProcs.map((p) => ({
                                title: p.attributes.title,
                                description: p.attributes.description,
                                documentType: p.attributes.documentTypes || [],
                                more: p.attributes.more || [],
                                enforcement: p.attributes.enforcement,
                                category: p.attributes.category,
                                subCategory: p.attributes.subCategory,
                                sources: p.attributes.sources || [],
                                lastUpdatedAt: p.attributes.lastUpdatedAt,
                            }));
                        }
                    }
                }
            }
            const additionalInfoGroups = data.attributes.informationGroups.filter((group) => group.name !== 'Visa Requirements' &&
                (group.name === 'Passport and Documents' ||
                    group.type === 'DOCUMENTS_AND_FORMS'));
            if (additionalInfoGroups.length > 0) {
                for (const infoGroup of additionalInfoGroups) {
                    const destGroupings = infoGroup.groupings || [];
                    for (const grouping of destGroupings) {
                        if (grouping.data && grouping.data.length > 0) {
                            const procIds = grouping.data.map((d) => d.id);
                            const additionalProcs = sherpaResponse.included.filter((inc) => procIds.includes(inc.id) && inc.type === 'PROCEDURE');
                            if (additionalProcs.length > 0) {
                                const requirements = additionalProcs.map((p) => ({
                                    title: p.attributes.title,
                                    description: p.attributes.description,
                                    documentType: p.attributes.documentTypes || [],
                                    more: p.attributes.more || [],
                                    enforcement: p.attributes.enforcement,
                                    category: p.attributes.category,
                                    subCategory: p.attributes.subCategory,
                                    sources: p.attributes.sources || [],
                                    lastUpdatedAt: p.attributes.lastUpdatedAt,
                                }));
                                result.additionalRequirements = [
                                    ...result.additionalRequirements,
                                    ...requirements,
                                ];
                            }
                        }
                    }
                }
            }
            if (!result.eligible && data.attributes.headline) {
                const headline = data.attributes.headline.toLowerCase();
                if (headline.includes('can enter') || headline.includes('can travel')) {
                    result.eligible = true;
                    if (headline.includes('visa free') ||
                        headline.includes('without a visa')) {
                        result.visaType = 'VISA_FREE';
                    }
                    else if (headline.includes('e-visa')) {
                        result.visaType = 'E_VISA';
                        result.eVisaAvailable = true;
                    }
                    else {
                        result.visaType = 'STANDARD_VISA';
                    }
                }
            }
            return {
                eligible: result.eligible,
                visaType: result.visaType,
                eVisaAvailable: result.eVisaAvailable,
                requirements: result.requirements,
                additionalRequirements: result.additionalRequirements,
                travelInfo: {
                    originCountry: data.attributes.travelNodes[0].locationName,
                    destinationCountry: data.attributes.travelNodes[1].locationName,
                    headline: data.attributes.headline || '',
                },
            };
        }
        catch (error) {
            this.logger.error('Error extracting visa requirements from Sherpa response', error);
            this.logger.debug('Sherpa response structure:', JSON.stringify(sherpaResponse, null, 2));
            return result;
        }
    }
};
exports.SherpaApiService = SherpaApiService;
exports.SherpaApiService = SherpaApiService = SherpaApiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('PRIMARY_CLIENT')),
    __metadata("design:paramtypes", [Function])
], SherpaApiService);
//# sourceMappingURL=sherpa.service.js.map