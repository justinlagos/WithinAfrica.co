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
var VisaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisaService = void 0;
const common_1 = require("@nestjs/common");
const crypto = require("crypto");
const common_2 = require("../../../libs/common");
const util_1 = require("../../../libs/common/helpers/util");
const visa_repository_1 = require("../repository/visa.repository");
const Ivisa_service_1 = require("./Ivisa.service");
const sherpa_service_1 = require("./sherpa.service");
let VisaService = VisaService_1 = class VisaService {
    constructor(sherpaApiService, rapidApiService) {
        this.sherpaApiService = sherpaApiService;
        this.rapidApiService = rapidApiService;
        this.logger = new common_1.Logger(VisaService_1.name);
    }
    async create(entity) {
        try {
            const visa = this.visaRepository.create(entity);
            return await this.visaRepository.save(visa);
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findAll() {
        try {
            return await this.visaRepository.findAll();
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async update(id, entity) {
        try {
            await this.visaRepository.findOneAndUpdate({ id }, entity);
            return await this.findById(id.toString());
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async delete(id) {
        try {
            await this.visaRepository.delete({ id });
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async findById(id) {
        try {
            return await this.visaRepository.findOne({ where: { id: id } });
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
            return null;
        }
    }
    async submitApplication(dto) {
        try {
            const application = this.visaRepository.create({
                ...dto,
                status: common_2.VisaStatus.SUBMITTED,
                provider: 'visa-provider',
                trackingUrl: 'https://visa-provider.com/track/' + crypto.randomUUID(),
                referenceNumber: 'EVA-' + new Date().getTime(),
            });
            return await this.create(application);
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async updateApplication(dto, applicationId) {
        try {
            const application = await this.getApplication(applicationId, null);
            if (!application) {
                throw new Error(' Visa Application not found');
            }
            let externalResponse;
            const updatedApplication = {
                ...dto,
                status: externalResponse.status,
            };
            await this.update(applicationId, updatedApplication);
            return await this.findById(applicationId);
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getAllApplications(query, user) {
        try {
            const result = await this.visaRepository.findPaginatedByUser(user.email, query);
            return result;
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getApplication(applicationId, user) {
        try {
            const where = { id: applicationId };
            if (user) {
                where.email = user.email;
            }
            const application = await this.visaRepository.findOne({
                where,
            });
            if (!application) {
                throw new Error('Visa application not found');
            }
            return application;
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async checkApplicationStatus(applicationId, application) {
        try {
            let status = common_2.VisaStatus.PENDING;
            if (status !== application.status) {
                await this.update(applicationId, { status: status });
            }
            return { status };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async cancelApplication(applicationId) {
        try {
            await this.update(applicationId, { status: common_2.VisaStatus.CANCELLED });
            return await this.findById(applicationId);
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async checkEligibility(nationality, destination, purpose, origin, currency, locale) {
        try {
            try {
                return await this.sherpaApiService.checkEligibility(nationality, destination, purpose, origin, currency, locale);
            }
            catch (error) {
                this.logger.error('Primary API (Sherpa) failed, falling back to secondary API', error);
                return (0, util_1.handleErrorCatch)(error);
            }
        }
        catch (error) {
            return (0, util_1.handleErrorCatch)(error);
        }
    }
    async getVisaFees(nationality, destination, visaType) {
        try {
            try {
                return await this.sherpaApiService.getVisaFees(nationality, destination, visaType);
            }
            catch (error) {
                this.logger.error('Primary API failed, falling back to secondary API', error);
                return await this.rapidApiService.getVisaFees(nationality, destination, visaType);
            }
        }
        catch (error) {
            return (0, util_1.handleErrorCatch)(error);
        }
    }
    async getProcessingTime(destination, visaType) {
        try {
            try {
                return await this.sherpaApiService.getProcessingTime(destination, visaType);
            }
            catch (error) {
                this.logger.error('Primary API failed, falling back to secondary API', error);
                return await this.rapidApiService.getProcessingTime(destination, visaType);
            }
        }
        catch (error) {
            return (0, util_1.handleErrorCatch)(error);
        }
    }
    async trackByTrackingNumber(trackingNumber) {
        try {
            const application = await this.visaRepository.findOne({
                where: {
                    referenceNumber: trackingNumber,
                },
            });
            if (!application) {
                throw new Error('Application not found');
            }
            const status = await this.checkApplicationStatus(application.id.toString(), application);
            return { ...application, ...status };
        }
        catch (error) {
            return (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.VisaService = VisaService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", visa_repository_1.VisaRepository)
], VisaService.prototype, "visaRepository", void 0);
exports.VisaService = VisaService = VisaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)()),
    __param(1, (0, common_1.Inject)()),
    __metadata("design:paramtypes", [sherpa_service_1.SherpaApiService,
        Ivisa_service_1.RapidApiService])
], VisaService);
//# sourceMappingURL=visa.service.js.map