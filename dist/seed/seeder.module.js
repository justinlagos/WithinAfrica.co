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
exports.SeederModule = void 0;
const common_1 = require("@nestjs/common");
const redis_module_1 = require("../libs/common/middlewares/redis.module");
const redis_service_1 = require("../libs/common/middlewares/redis.service");
const openai_module_1 = require("../modules/openai/openai.module");
const openai_service_1 = require("../modules/openai/service/openai.service");
const toolkit_repository_1 = require("../modules/toolkits/repository/toolkit.repository");
const toolkit_data_populator_service_1 = require("../modules/toolkits/service/toolkit-data-populator.service");
const toolkit_seeder_service_1 = require("../modules/toolkits/service/toolkit-seeder.service");
const seeder_command_1 = require("./seeder-command");
let SeederModule = class SeederModule {
    constructor(seederCommand) {
        this.seederCommand = seederCommand;
    }
    async onModuleInit() {
    }
};
exports.SeederModule = SeederModule;
exports.SeederModule = SeederModule = __decorate([
    (0, common_1.Module)({
        imports: [redis_module_1.RedisModule, openai_module_1.OpenAiModule],
        providers: [
            seeder_command_1.SeederCommand,
            toolkit_seeder_service_1.ToolkitSeederService,
            toolkit_data_populator_service_1.ToolkitDataPopulator,
            toolkit_repository_1.ToolkitRepository,
            redis_service_1.RedisService,
            openai_service_1.OpenAiService,
        ],
    }),
    __metadata("design:paramtypes", [seeder_command_1.SeederCommand])
], SeederModule);
//# sourceMappingURL=seeder.module.js.map