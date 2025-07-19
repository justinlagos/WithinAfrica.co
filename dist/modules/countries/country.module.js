"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SavedCountryModule = void 0;
const common_1 = require("@nestjs/common");
const saved_countries_controller_1 = require("./controller/saved-countries.controller");
const savedCountry_service_1 = require("./service/savedCountry.service");
const savedCountry_repository_1 = require("./repository/savedCountry.repository");
const user_repository_1 = require("../auth/repository/user.repository");
let SavedCountryModule = class SavedCountryModule {
};
exports.SavedCountryModule = SavedCountryModule;
exports.SavedCountryModule = SavedCountryModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [saved_countries_controller_1.SavedCountryController],
        providers: [savedCountry_service_1.SavedCountryService, savedCountry_repository_1.SavedCountryRepository, user_repository_1.UserRepository],
        exports: [savedCountry_service_1.SavedCountryService, savedCountry_repository_1.SavedCountryRepository],
    })
], SavedCountryModule);
//# sourceMappingURL=country.module.js.map