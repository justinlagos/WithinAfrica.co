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
var NodeMailer_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NodeMailer = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = require("nodemailer");
const config_2 = require("../../config");
const util_1 = require("../common/helpers/util");
let NodeMailer = NodeMailer_1 = class NodeMailer {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(NodeMailer_1.name);
        this.transporter = nodemailer.createTransport({
            host: this.configService.get('EMAIL_HOST'),
            port: 587,
            secure: false,
            requireTLS: true,
            debug: true,
            logger: true,
            auth: {
                user: this.configService.get('EMAIL_USER'),
                pass: this.configService.get('EMAIL_PASSWORD'),
            },
            tls: {
                rejectUnauthorized: false,
            },
        });
    }
    async send(data) {
        try {
            const mailOptions = {
                from: config_2.Config.EMAIL_USER,
                ...data,
            };
            const info = await this.transporter.sendMail(mailOptions);
            this.logger.log('Email sent successfully!');
            return info;
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.NodeMailer = NodeMailer;
exports.NodeMailer = NodeMailer = NodeMailer_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], NodeMailer);
//# sourceMappingURL=node-mailer.js.map