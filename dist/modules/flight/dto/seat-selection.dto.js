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
exports.SeatSelectionDto = exports.SeatFilter = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var SeatFilter;
(function (SeatFilter) {
    SeatFilter["Available"] = "Available";
    SeatFilter["Selected"] = "Selected";
    SeatFilter["Taken"] = "Taken";
})(SeatFilter || (exports.SeatFilter = SeatFilter = {}));
class SeatSelectionDto {
    static _OPENAPI_METADATA_FACTORY() {
        return { filter: { required: true, enum: require("./seat-selection.dto").SeatFilter }, selectedSeats: { required: false, type: () => [String] } };
    }
}
exports.SeatSelectionDto = SeatSelectionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: SeatFilter }),
    (0, class_validator_1.IsEnum)(SeatFilter),
    __metadata("design:type", String)
], SeatSelectionDto.prototype, "filter", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: [String],
        example: ['12A', '12B'],
        description: 'If filter=Selected, these are the chosen seats'
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], SeatSelectionDto.prototype, "selectedSeats", void 0);
//# sourceMappingURL=seat-selection.dto.js.map