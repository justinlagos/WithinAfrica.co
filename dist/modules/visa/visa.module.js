"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisaModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
const visa_controller_1 = require("./controller/visa.controller");
const visa_repository_1 = require("./repository/visa.repository");
const visa_service_1 = require("./service/visa.service");
const user_repository_1 = require("../auth/repository/user.repository");
const sherpa_service_1 = require("./service/sherpa.service");
const Ivisa_service_1 = require("./service/Ivisa.service");
let VisaModule = class VisaModule {
};
exports.VisaModule = VisaModule;
exports.VisaModule = VisaModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [visa_controller_1.VisaController],
        providers: [
            visa_repository_1.VisaRepository,
            visa_service_1.VisaService,
            sherpa_service_1.SherpaApiService,
            Ivisa_service_1.RapidApiService,
            user_repository_1.UserRepository,
            {
                provide: 'PRIMARY_CLIENT',
                useFactory: () => {
                    return axios_1.default.create({
                        baseURL: 'https://requirements-api.joinsherpa.com',
                        headers: {
                            'Content-Type': 'application/vnd.api+json',
                            'X-Api-Key': 'AIzaSyCd3jDrVQKwFnj_hk3j1gIjkqCghP3c3TY',
                        },
                    });
                },
            },
            {
                provide: 'FALLBACK_CLIENT',
                useFactory: () => {
                    return axios_1.default.create({
                        baseURL: 'https://visa-requirement.p.rapidapi.com',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-RapidAPI-Key': '705fcc920emsh7cddd093bdc0b8bp17d53bjsnaa7deb2d409a',
                            'X-RapidAPI-Host': 'visa-requirement.p.rapidapi.com',
                        },
                    });
                },
            },
        ],
    })
], VisaModule);
//# sourceMappingURL=visa.module.js.map