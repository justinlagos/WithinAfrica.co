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
exports.UserToolkit = exports.ToolkitType = void 0;
const openapi = require("@nestjs/swagger");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../auth/entity/user.entity");
var ToolkitType;
(function (ToolkitType) {
    ToolkitType["CHECKLIST"] = "Check List";
    ToolkitType["TRAVEL_GUIDE"] = "Travel Guide";
    ToolkitType["MAPS"] = "Maps";
    ToolkitType["LOCAL_TIPS"] = "Local Tips";
    ToolkitType["LANGUAGE_GUIDE"] = "Language Guide";
})(ToolkitType || (exports.ToolkitType = ToolkitType = {}));
let UserToolkit = class UserToolkit extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { title: { required: true, type: () => String }, type: { required: true, enum: require("./user-toolkit.entity").ToolkitType }, description: { required: true, type: () => String }, downloadUrl: { required: false, type: () => String }, user: { required: true, type: () => require("../../auth/entity/user.entity").User }, userId: { required: true, type: () => String } };
    }
};
exports.UserToolkit = UserToolkit;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], UserToolkit.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ToolkitType }),
    __metadata("design:type", String)
], UserToolkit.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], UserToolkit.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], UserToolkit.prototype, "downloadUrl", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.userToolkits, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], UserToolkit.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id' }),
    __metadata("design:type", String)
], UserToolkit.prototype, "userId", void 0);
exports.UserToolkit = UserToolkit = __decorate([
    (0, typeorm_1.Entity)('user_toolkits')
], UserToolkit);
//# sourceMappingURL=user-toolkit.entity.js.map