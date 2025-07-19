"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeatFilter = exports.MealOption = exports.BaggageOption = void 0;
const openapi = require("@nestjs/swagger");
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
var SeatFilter;
(function (SeatFilter) {
    SeatFilter["Available"] = "Available";
    SeatFilter["Selected"] = "Selected";
    SeatFilter["Taken"] = "Taken";
})(SeatFilter || (exports.SeatFilter = SeatFilter = {}));
//# sourceMappingURL=tr_flight-booking.dto.js.map