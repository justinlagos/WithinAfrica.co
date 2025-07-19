"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
const config_1 = require("../../config");
const user_repository_1 = require("../auth/repository/user.repository");
const hotels_controller_1 = require("./controller/hotels.controller");
const hotels_repository_1 = require("./repository/hotels.repository");
const amadeus_service_1 = require("./service/amadeus.service");
const hotels_service_1 = require("./service/hotels.service");
const trawex_hotels_service_1 = require("./service/trawex-hotels.service");
let HotelModule = class HotelModule {
};
exports.HotelModule = HotelModule;
exports.HotelModule = HotelModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [hotels_controller_1.HotelsController],
        providers: [
            hotels_service_1.HotelsService,
            amadeus_service_1.AmadeusService,
            trawex_hotels_service_1.TrawexHotelsService,
            hotels_repository_1.HotelRepository,
            user_repository_1.UserRepository,
            {
                provide: 'AMADEUS_CLIENT',
                useFactory: () => axios_1.default.create({
                    baseURL: config_1.Config.AMADEUS_BASE_URL,
                    headers: {
                        Accept: 'application/json',
                    },
                }),
            },
            {
                provide: 'FALLBACK_CLIENT',
                useFactory: () => axios_1.default.create({
                    baseURL: 'https://travelnext.works/api',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }),
            },
        ],
        exports: [
            hotels_service_1.HotelsService,
            amadeus_service_1.AmadeusService,
            trawex_hotels_service_1.TrawexHotelsService,
            hotels_repository_1.HotelRepository,
            user_repository_1.UserRepository,
            {
                provide: 'AMADEUS_CLIENT',
                useFactory: () => axios_1.default.create({
                    baseURL: config_1.Config.AMADEUS_BASE_URL,
                    headers: {
                        Accept: 'application/json',
                    },
                }),
            },
            {
                provide: 'FALLBACK_CLIENT',
                useFactory: () => axios_1.default.create({
                    baseURL: 'https://travelnext.works/api',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }),
            },
        ],
    })
], HotelModule);
//# sourceMappingURL=hotel.module.js.map