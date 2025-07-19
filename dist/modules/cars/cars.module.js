"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarModule = void 0;
const common_1 = require("@nestjs/common");
const car_controller_1 = require("./controller/car.controller");
const car_service_1 = require("./service/car.service");
const car_repository_1 = require("./repository/car.repository");
const axios_1 = require("axios");
const user_repository_1 = require("../auth/repository/user.repository");
const location_repository_1 = require("./repository/location.repository");
let CarModule = class CarModule {
};
exports.CarModule = CarModule;
exports.CarModule = CarModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [car_controller_1.CarController],
        providers: [
            car_service_1.CarService,
            car_repository_1.CarRepository,
            location_repository_1.LocationRepository,
            user_repository_1.UserRepository,
            {
                provide: 'PRIMARY_CLIENT',
                useValue: axios_1.default.create({
                    baseURL: 'https://test.api.amadeus.com',
                    headers: { 'Content-Type': 'application/json' },
                }),
            },
            {
                provide: 'FALLBACK_CLIENT',
                useValue: axios_1.default.create({
                    baseURL: 'https://fallback.api.example.com',
                    headers: { 'Content-Type': 'application/json' },
                }),
            },
        ],
    })
], CarModule);
//# sourceMappingURL=cars.module.js.map