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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnumsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const emum_service_1 = require("./emum.service");
let EnumsController = class EnumsController {
    constructor(enumsService) {
        this.enumsService = enumsService;
    }
    getAll() {
        return this.enumsService.getAllEnums();
    }
    getOne(name) {
        return this.enumsService.getEnum(name);
    }
};
exports.EnumsController = EnumsController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EnumsController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':name'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EnumsController.prototype, "getOne", null);
exports.EnumsController = EnumsController = __decorate([
    (0, common_1.Controller)({
        path: 'enums',
        version: '1',
    }),
    __metadata("design:paramtypes", [emum_service_1.EnumsService])
], EnumsController);
//# sourceMappingURL=enum.controller.js.map