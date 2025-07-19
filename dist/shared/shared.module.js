"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedModule = void 0;
const common_1 = require("@nestjs/common");
const node_mailer_1 = require("../libs/email/node-mailer");
const email_service_1 = require("./email.service");
const user_repository_1 = require("../modules/auth/repository/user.repository");
const enum_controller_1 = require("./enums/enum.controller");
const emum_service_1 = require("./enums/emum.service");
const infrastructure = [
    {
        provide: 'EMAIL_CLIENT',
        useClass: node_mailer_1.NodeMailer,
    },
];
let SharedModule = class SharedModule {
};
exports.SharedModule = SharedModule;
exports.SharedModule = SharedModule = __decorate([
    (0, common_1.Module)({
        controllers: [enum_controller_1.EnumsController],
        providers: [...infrastructure, email_service_1.EmailService, user_repository_1.UserRepository, emum_service_1.EnumsService],
        exports: [...infrastructure, email_service_1.EmailService, user_repository_1.UserRepository],
    })
], SharedModule);
//# sourceMappingURL=shared.module.js.map