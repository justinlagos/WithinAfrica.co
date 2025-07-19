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
exports.UserSavedToolkit = void 0;
const openapi = require("@nestjs/swagger");
const user_entity_1 = require("../../auth/entity/user.entity");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
const toolkit_entity_1 = require("./toolkit.entity");
let UserSavedToolkit = class UserSavedToolkit extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { country: { required: true, type: () => String }, savedAt: { required: true, type: () => Date }, user: { required: true, type: () => require("../../auth/entity/user.entity").User }, userId: { required: true, type: () => String }, toolkit: { required: true, type: () => require("./toolkit.entity").CountryToolkit }, toolkitId: { required: true, type: () => String } };
    }
};
exports.UserSavedToolkit = UserSavedToolkit;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], UserSavedToolkit.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], UserSavedToolkit.prototype, "savedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.savedToolkit, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], UserSavedToolkit.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", String)
], UserSavedToolkit.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => toolkit_entity_1.CountryToolkit, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'toolkit_id' }),
    __metadata("design:type", toolkit_entity_1.CountryToolkit)
], UserSavedToolkit.prototype, "toolkit", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'toolkit_id' }),
    __metadata("design:type", String)
], UserSavedToolkit.prototype, "toolkitId", void 0);
exports.UserSavedToolkit = UserSavedToolkit = __decorate([
    (0, typeorm_1.Entity)('user_saved_toolkit')
], UserSavedToolkit);
//# sourceMappingURL=saved-toolkits.entity.js.map