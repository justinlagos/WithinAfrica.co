"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightModule = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const flight_controller_1 = require("./controller/flight.controller");
const flight_booking_repository_1 = require("./repository/flight-booking.repository");
const flight_search_repository_1 = require("./repository/flight-search.repository");
const airport_service_1 = require("./serice/airport.service");
const flight_service_1 = require("./serice/flight.service");
const user_repository_1 = require("../auth/repository/user.repository");
const amadeusService_1 = require("./providers/amadeusService");
const flightOffer_repo_1 = require("./repository/flightOffer.repo");
let FlightModule = class FlightModule {
};
exports.FlightModule = FlightModule;
exports.FlightModule = FlightModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule],
        controllers: [flight_controller_1.FlightController],
        providers: [
            flight_service_1.FlightService,
            airport_service_1.AirportService,
            flight_booking_repository_1.FlightBookingRepository,
            flight_search_repository_1.FlightSearchRepository,
            user_repository_1.UserRepository,
            amadeusService_1.AmadeusService,
            flightOffer_repo_1.FlightOfferRepository
        ],
        exports: [
            flight_service_1.FlightService,
            flight_booking_repository_1.FlightBookingRepository,
            flight_search_repository_1.FlightSearchRepository,
            airport_service_1.AirportService,
            axios_1.HttpModule,
        ],
    })
], FlightModule);
//# sourceMappingURL=flight.module.js.map