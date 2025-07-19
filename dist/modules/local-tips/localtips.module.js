"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalTipsModule = void 0;
const common_1 = require("@nestjs/common");
const user_repository_1 = require("../auth/repository/user.repository");
const openai_module_1 = require("../openai/openai.module");
const openai_service_1 = require("../openai/service/openai.service");
const local_tips_controller_1 = require("./controller/local-tips.controller");
const local_tips_repository_1 = require("./repository/local-tips.repository");
const local_tips_service_1 = require("./service/local-tips.service");
let LocalTipsModule = class LocalTipsModule {
};
exports.LocalTipsModule = LocalTipsModule;
exports.LocalTipsModule = LocalTipsModule = __decorate([
    (0, common_1.Module)({
        imports: [openai_module_1.OpenAiModule],
        controllers: [local_tips_controller_1.LocalTipsController],
        providers: [
            local_tips_service_1.LocalTipsService,
            openai_service_1.OpenAiService,
            local_tips_repository_1.LocalTipsRepository,
            user_repository_1.UserRepository,
        ],
    })
], LocalTipsModule);
//# sourceMappingURL=localtips.module.js.map