"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolkitModule = void 0;
const common_1 = require("@nestjs/common");
const shared_module_1 = require("../../shared/shared.module");
const extratoolkit_controller_1 = require("./controller/extratoolkit.controller");
const toolkit_controller_1 = require("./controller/toolkit.controller");
const saved_toolkit_repository_1 = require("./repository/saved-toolkit-repository");
const toolkit_repository_1 = require("./repository/toolkit.repository");
const extra_toolkit_service_1 = require("./service/extra-toolkit.service");
const toolkit_service_1 = require("./service/toolkit.service");
const visa_repository_1 = require("../visa/repository/visa.repository");
const toolkit_data_populator_service_1 = require("./service/toolkit-data-populator.service");
const openai_module_1 = require("../openai/openai.module");
let ToolkitModule = class ToolkitModule {
};
exports.ToolkitModule = ToolkitModule;
exports.ToolkitModule = ToolkitModule = __decorate([
    (0, common_1.Module)({
        imports: [shared_module_1.SharedModule, openai_module_1.OpenAiModule],
        controllers: [toolkit_controller_1.ToolkitController, extratoolkit_controller_1.ExtraToolkitController],
        providers: [
            toolkit_service_1.ToolkitService,
            toolkit_repository_1.ToolkitRepository,
            extra_toolkit_service_1.ExtraToolkitService,
            visa_repository_1.VisaRepository,
            toolkit_data_populator_service_1.ToolkitDataPopulator,
            saved_toolkit_repository_1.SavedToolKitRepository,
        ],
    })
], ToolkitModule);
//# sourceMappingURL=toolkit.module.js.map