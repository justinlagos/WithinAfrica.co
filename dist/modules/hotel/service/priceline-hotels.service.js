"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PricelineHotelsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PricelineHotelsService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
let PricelineHotelsService = PricelineHotelsService_1 = class PricelineHotelsService {
    constructor() {
        this.logger = new common_1.Logger(PricelineHotelsService_1.name);
        this.BASE_URL = 'https://api-sandbox.rezserver.com/api/car';
        this.REFID = process.env.PRICELINE_REFID;
        this.API_KEY = process.env.PRICELINE_API_KEY;
    }
    async sendGetRequest(endpoint, params) {
        try {
            const response = await axios_1.default.get(`${this.BASE_URL}/${endpoint}`, {
                params: {
                    refid: this.REFID,
                    api_key: this.API_KEY,
                    format: 'json2',
                    ...params,
                },
            });
            return response.data;
        }
        catch (error) {
            this.logger.error(`GET ${endpoint} failed`, error);
            throw error;
        }
    }
    async sendPostRequest(endpoint, data) {
        try {
            const response = await axios_1.default.post(`${this.BASE_URL}/${endpoint}`, new URLSearchParams({
                refid: this.REFID,
                api_key: this.API_KEY,
                format: 'json2',
                ...data,
            }));
            return response.data;
        }
        catch (error) {
            this.logger.error(`POST ${endpoint} failed`, error);
            throw error;
        }
    }
    async searchHotels(dto) {
        const params = {
            pickup_date: dto.pickup_date,
            dropoff_date: dto.dropoff_date,
            pickup_airport_code: dto.pickup_airport_code,
            pickup_time: dto.pickup_time ?? '10:00',
            dropoff_time: dto.dropoff_time ?? '10:00',
            currency: dto.currency ?? 'USD',
            driver_age: dto.driver_age,
            client_ip: dto.client_ip,
            client_user_agent: dto.client_user_agent,
            sid: dto.sid,
            sort: dto.sort,
            campaign_only: dto.campaign_only,
        };
        const data = await this.sendGetRequest('getResultsRequest', params);
        return data?.getCarResultsRequest?.results || [];
    }
    async getContract(dto) {
        const params = {
            ppn_bundle: dto.ppn_bundle,
            currency: dto.currency,
            client_ip: dto.client_ip,
            client_user_agent: dto.client_user_agent,
            sid: dto.sid,
        };
        const data = await this.sendGetRequest('getContractRequest', params);
        return data?.getCarContractRequest?.results || {};
    }
    async bookHotel(dto) {
        const data = {
            ppn_bundle: dto.ppn_bundle,
            cust_email: dto.cust_email,
            cust_phone: dto.cust_phone,
            driver_first_name: dto.driver_first_name,
            driver_last_name: dto.driver_last_name,
            client_ip: dto.client_ip,
            client_user_agent: dto.client_user_agent,
            sid: dto.sid,
        };
        const response = await this.sendPostRequest('getBookRequest', data);
        return response?.getCarBookRequest?.results || {};
    }
};
exports.PricelineHotelsService = PricelineHotelsService;
exports.PricelineHotelsService = PricelineHotelsService = PricelineHotelsService_1 = __decorate([
    (0, common_1.Injectable)()
], PricelineHotelsService);
//# sourceMappingURL=priceline-hotels.service.js.map