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
exports.TravelAddOnsDto = exports.MealOption = exports.BaggageOption = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var BaggageOption;
(function (BaggageOption) {
    BaggageOption["Standard"] = "Standard Bag";
    BaggageOption["Checked23"] = "Checked Baggage 23kg";
    BaggageOption["Checked32"] = "Checked Baggage 32kg";
})(BaggageOption || (exports.BaggageOption = BaggageOption = {}));
var MealOption;
(function (MealOption) {
    MealOption["Standard"] = "Standard Meal";
    MealOption["Premium"] = "Premium Meal";
})(MealOption || (exports.MealOption = MealOption = {}));
class TravelAddOnsDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { baggageOption: { required: true, enum: require("./travel-addOns.dto").BaggageOption }, mealPreference: { required: true, enum: require("./travel-addOns.dto").MealOption } };
    }
}
exports.TravelAddOnsDto = TravelAddOnsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: BaggageOption }),
    (0, class_validator_1.IsEnum)(BaggageOption),
    __metadata("design:type", String)
], TravelAddOnsDto.prototype, "baggageOption", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: MealOption }),
    (0, class_validator_1.IsEnum)(MealOption),
    __metadata("design:type", String)
], TravelAddOnsDto.prototype, "mealPreference", void 0);
//# sourceMappingURL=travel-addOns.dto.js.map