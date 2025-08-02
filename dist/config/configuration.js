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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Config = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
class Configuration {
    constructor() {
        this.logger = new common_1.Logger(Configuration.name);
        this.DATABASE_HOST = process.env.DATABASE_HOST;
        this.DATABASE_PORT = Number(process.env.DATABASE_PORT);
        this.DATABASE_USER = process.env.DATABASE_USER;
        this.DATABASE_NAME = process.env.DATABASE_NAME;
        this.DATABASE_PASSWORD = process.env.DATABASE_PASSWORD;
        this.DATABASE_SYNC = true;
        this.PORT = Number(process.env.PORT);
        this.EMAIL_USER = process.env.EMAIL_USER;
        this.EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
        this.JWT_SECRET = process.env.JWT_SECRET;
        this.FRONTEND_URL = process.env.FRONTEND_URL;
        this.REDIS_HOST = process.env.REDIS_HOST;
        this.REDIS_URL = process.env.REDIS_URL;
        this.REDIS_PORT = Number(process.env.REDIS_PORT);
        this.FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID;
        this.FIREBASE_CLIENT_EMAIL = process.env.FIREBASE_CLIENT_EMAIL;
        this.FIREBASE_PRIVATE_KEY = process.env.FIREBASE_PRIVATE_KEY;
        this.AMADEUS_BASE_URL = process.env.AMADEUS_BASE_URL;
        this.HOTELBEDS_BASE_URL = process.env.HOTELBEDS_BASE_URL;
        this.HOTELBEDS_API_KEY = process.env.HOTELBEDS_API_KEY;
        this.AMADEUS_CLIENT_ID = process.env.AMADEUS_CLIENT_ID;
        this.AMADEUS_CLIENT_SECRET = process.env.AMADEUS_CLIENT_SECRET;
        this.HOTELBEDS_SHARED_SECRET = process.env
            .HOTELBEDS_SHARED_SECRET;
        this.SHERPA_BASE_URL = process.env.SHERPA_BASE_URL;
        this.SHERPA_API_KEY = process.env.SHERPA_API_KEY;
        this.FLUXIR_BASE_URL = process.env.FLUXIR_BASE_URL;
        this.WEATHER_API_KEY = process.env.WEATHER_API_KEY;
        this.TIMEZONE_API_KEY = process.env.TIMEZONE_API_KEY;
        this.FRANKFURTER_API_KEY = process.env.FRANKFURTER_API_KEY;
        this.OPENAI_API_KEY = process.env.OPENAI_API_KEY;
        this.OPENAI_BASE_URL = process.env.OPENAI_BASE_URL;
        this.OPENTRIPMAP_API_KEY = process.env.OPENTRIPMAP_API_KEY;
        this.LOCAL_TIPS_REFRESH_DAYS = process.env
            .LOCAL_TIPS_REFRESH_DAYS;
        this.OPENTRIPMAP_BASE_URL = process.env.OPENTRIPMAP_BASE_URL;
        this.EXCHANGEHOST_API_KEY = process.env.EXCHANGEHOST_API_KEY;
        this.FLUXIR_BASE_URL_KEY = process.env.FLUXIR_BASE_URL_KEY;
        this.STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
        this.STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET;
        const error = (0, class_validator_1.validateSync)(this);
        if (!error.length)
            return;
        this.logger.error(`Config validation error: ${JSON.stringify(error[0])}`);
        process.exit(1);
    }
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "DATABASE_HOST", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], Configuration.prototype, "DATABASE_PORT", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "DATABASE_USER", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "DATABASE_NAME", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "DATABASE_PASSWORD", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], Configuration.prototype, "PORT", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "EMAIL_USER", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "EMAIL_PASSWORD", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "JWT_SECRET", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "FRONTEND_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "REDIS_HOST", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "REDIS_URL", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], Configuration.prototype, "REDIS_PORT", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "FIREBASE_PROJECT_ID", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "FIREBASE_CLIENT_EMAIL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "FIREBASE_PRIVATE_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "AMADEUS_BASE_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "HOTELBEDS_BASE_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "HOTELBEDS_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "AMADEUS_CLIENT_ID", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "AMADEUS_CLIENT_SECRET", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "HOTELBEDS_SHARED_SECRET", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "SHERPA_BASE_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "SHERPA_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "FLUXIR_BASE_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "WEATHER_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "TIMEZONE_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "FRANKFURTER_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "OPENAI_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "OPENAI_BASE_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "OPENTRIPMAP_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "LOCAL_TIPS_REFRESH_DAYS", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "OPENTRIPMAP_BASE_URL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "EXCHANGEHOST_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "FLUXIR_BASE_URL_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "STRIPE_SECRET_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], Configuration.prototype, "STRIPE_WEBHOOK_SECRET", void 0);
exports.Config = new Configuration();
//# sourceMappingURL=configuration.js.map