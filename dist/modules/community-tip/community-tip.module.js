"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunityTipModule = void 0;
const common_1 = require("@nestjs/common");
const shared_module_1 = require("../../shared/shared.module");
const community_tip_controller_1 = require("./controller/community-tip.controller");
const community_tips_repository_1 = require("./repository/community-tips-repository");
const community_tips_service_1 = require("./service/community-tips-service");
const user_repository_1 = require("../auth/repository/user.repository");
let CommunityTipModule = class CommunityTipModule {
};
exports.CommunityTipModule = CommunityTipModule;
exports.CommunityTipModule = CommunityTipModule = __decorate([
    (0, common_1.Module)({
        imports: [
            shared_module_1.SharedModule,
        ],
        controllers: [community_tip_controller_1.CommunityTipController],
        providers: [
            community_tips_service_1.CommunityTipService,
            community_tips_repository_1.CommunityTipsRepository,
            user_repository_1.UserRepository,
        ],
    })
], CommunityTipModule);
//# sourceMappingURL=community-tip.module.js.map