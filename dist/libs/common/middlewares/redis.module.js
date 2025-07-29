"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisModule = void 0;
const config_1 = require("../../../config");
const common_1 = require("@nestjs/common");
const ioredis_1 = require("ioredis");
const redisc_controller_1 = require("./redisc.controller");
const redis_service_1 = require("./redis.service");
let RedisModule = class RedisModule {
};
exports.RedisModule = RedisModule;
exports.RedisModule = RedisModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        controllers: [redisc_controller_1.RedisController],
        providers: [
            redis_service_1.RedisService,
            {
                provide: 'REDIS_CLIENT',
                useFactory: () => {
                    const redisUrl = config_1.Config.REDIS_URL || 'redis://localhost:6379';
                    const client = new ioredis_1.default(redisUrl);
                    client.on('error', (err) => {
                        console.error('[Redis Error]', err.message || err);
                    });
                    return client;
                },
            },
        ],
        exports: ['REDIS_CLIENT'],
    })
], RedisModule);
//# sourceMappingURL=redis.module.js.map