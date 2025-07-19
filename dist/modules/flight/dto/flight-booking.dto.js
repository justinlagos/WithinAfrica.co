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
exports.FlightBookingDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const passenger_dto_1 = require("./passenger.dto");
const travel_addOns_dto_1 = require("./travel-addOns.dto");
const seat_selection_dto_1 = require("./seat-selection.dto");
const extra_options_dto_1 = require("./extra-options.dto");
class FlightBookingDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { searchSessionId: { required: true, type: () => String }, offerId: { required: true, type: () => String }, passengerDetails: { required: true, type: () => [require("./passenger.dto").PassengerDto] }, travelAddOns: { required: true, type: () => require("./travel-addOns.dto").TravelAddOnsDto }, seatSelection: { required: true, type: () => require("./seat-selection.dto").SeatSelectionDto }, extraOptions: { required: true, type: () => require("./extra-options.dto").ExtraOptionsDto } };
    }
}
exports.FlightBookingDto = FlightBookingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '96de4e54-7cc5-4e3e-87d2-7f52c4f319ef', required: false, }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], FlightBookingDto.prototype, "searchSessionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '3', required: false, }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], FlightBookingDto.prototype, "offerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: true, }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => passenger_dto_1.PassengerDto),
    __metadata("design:type", Array)
], FlightBookingDto.prototype, "passengerDetails", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: travel_addOns_dto_1.TravelAddOnsDto }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => travel_addOns_dto_1.TravelAddOnsDto),
    __metadata("design:type", travel_addOns_dto_1.TravelAddOnsDto)
], FlightBookingDto.prototype, "travelAddOns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: seat_selection_dto_1.SeatSelectionDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => seat_selection_dto_1.SeatSelectionDto),
    __metadata("design:type", seat_selection_dto_1.SeatSelectionDto)
], FlightBookingDto.prototype, "seatSelection", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: extra_options_dto_1.ExtraOptionsDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => extra_options_dto_1.ExtraOptionsDto),
    __metadata("design:type", extra_options_dto_1.ExtraOptionsDto)
], FlightBookingDto.prototype, "extraOptions", void 0);
//# sourceMappingURL=flight-booking.dto.js.map