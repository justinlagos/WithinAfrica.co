"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DomainModule = void 0;
const common_1 = require("@nestjs/common");
const shared_module_1 = require("../shared/shared.module");
const auth_module_1 = require("./auth/auth.module");
const blog_module_1 = require("./blog/blog.module");
const cars_module_1 = require("./cars/cars.module");
const community_tip_module_1 = require("./community-tip/community-tip.module");
const country_module_1 = require("./countries/country.module");
const flight_module_1 = require("./flight/flight.module");
const hotel_module_1 = require("./hotel/hotel.module");
const localtips_module_1 = require("./local-tips/localtips.module");
const notifications_module_1 = require("./notifications/notifications.module");
const openai_module_1 = require("./openai/openai.module");
const payment_module_1 = require("./payment/payment.module");
const toolkit_module_1 = require("./toolkits/toolkit.module");
const visa_module_1 = require("./visa/visa.module");
let DomainModule = class DomainModule {
};
exports.DomainModule = DomainModule;
exports.DomainModule = DomainModule = __decorate([
    (0, common_1.Module)({
        imports: [
            payment_module_1.PaymentModule,
            auth_module_1.AuthModule,
            cars_module_1.CarModule,
            visa_module_1.VisaModule,
            hotel_module_1.HotelModule,
            toolkit_module_1.ToolkitModule,
            shared_module_1.SharedModule,
            flight_module_1.FlightModule,
            localtips_module_1.LocalTipsModule,
            openai_module_1.OpenAiModule,
            notifications_module_1.NotificationModule,
            country_module_1.SavedCountryModule,
            community_tip_module_1.CommunityTipModule,
            blog_module_1.BlogModule,
        ],
    })
], DomainModule);
//# sourceMappingURL=domain.module.js.map