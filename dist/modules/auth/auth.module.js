"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const firebase_auth_service_1 = require("../../libs/infra/auth/firebase-auth.service");
const shared_module_1 = require("../../shared/shared.module");
const rental_repository_1 = require("../cars/repository/rental.repository");
const flight_module_1 = require("../flight/flight.module");
const hotel_module_1 = require("../hotel/hotel.module");
const visa_repository_1 = require("../visa/repository/visa.repository");
const admin_controller_1 = require("./controllers/admin.controller");
const auth_controller_1 = require("./controllers/auth.controller");
const user_controller_1 = require("./controllers/user.controller");
const otp_repository_1 = require("./repository/otp.repository");
const user_repository_1 = require("./repository/user.repository");
const admin_service_1 = require("./services/admin.service");
const auth_service_1 = require("./services/auth.service");
const user_service_1 = require("./services/user.service");
const user_toolkit_repository_1 = require("../toolkits/repository/user-toolkit.repository");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [shared_module_1.SharedModule, flight_module_1.FlightModule, hotel_module_1.HotelModule],
        controllers: [auth_controller_1.AuthController, user_controller_1.UserController, admin_controller_1.AdminController],
        providers: [
            user_repository_1.UserRepository,
            auth_service_1.AuthService,
            user_service_1.UserService,
            otp_repository_1.OtpRepository,
            firebase_auth_service_1.FirebaseAuthService,
            admin_service_1.AdminService,
            visa_repository_1.VisaRepository,
            rental_repository_1.RentalRepository,
            user_toolkit_repository_1.UserToolkitRepository,
        ],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map