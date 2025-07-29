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
exports.RedisService = void 0;
const common_1 = require("@nestjs/common");
const ioredis_1 = require("ioredis");
let RedisService = class RedisService {
    constructor(client) {
        this.client = client;
    }
    async ping() {
        try {
            return await this.client.ping();
        }
        catch (error) {
            console.error('Error pinging Redis:', error);
            throw error;
        }
    }
    async set(key, value, ttlInSeconds) {
        try {
            if (ttlInSeconds) {
                await this.client.set(key, value, 'EX', ttlInSeconds);
            }
            else {
                await this.client.set(key, value);
            }
        }
        catch (error) {
            console.error('Error setting key in Redis:', error);
            throw error;
        }
    }
    async get(key) {
        try {
            return await this.client.get(key);
        }
        catch (error) {
            console.error('Error getting key from Redis:', error);
            throw error;
        }
    }
    async clear(key) {
        try {
            await this.client.del(key);
        }
        catch (error) {
            console.error('Error clearing key in Redis:', error);
            throw error;
        }
    }
    async exists(key) {
        try {
            const result = await this.client.exists(key);
            return result > 0;
        }
        catch (error) {
            console.error('Error checking existence of key in Redis:', error);
            throw error;
        }
    }
    async clearPattern(pattern) {
        try {
            const keys = await this.findAllKeys(pattern);
            if (keys.length > 0) {
                await this.client.del(keys);
            }
        }
        catch (error) {
            console.error('Error clearing keys by pattern in Redis:', error);
            throw error;
        }
    }
    async findAllKeys(pattern) {
        try {
            const keys = [];
            let cursor = '0';
            do {
                const [nextCursor, foundKeys] = await this.client.scan(cursor, 'MATCH', pattern);
                cursor = nextCursor;
                keys.push(...foundKeys);
            } while (cursor !== '0');
            return keys;
        }
        catch (error) {
            console.error('Error finding keys in Redis:', error);
            throw error;
        }
    }
    async setExpirationDate(key, ttlInSeconds) {
        try {
            await this.client.expire(key, ttlInSeconds);
        }
        catch (error) {
            console.error('Error setting expiration for key in Redis:', error);
            throw error;
        }
    }
    async executeWithCache(key, ttlInSeconds, func) {
        const cachedValue = await this.get(key);
        if (cachedValue) {
            return JSON.parse(cachedValue);
        }
        const result = await func();
        await this.set(key, JSON.stringify(result), ttlInSeconds);
        return result;
    }
};
exports.RedisService = RedisService;
exports.RedisService = RedisService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('REDIS_CLIENT')),
    __metadata("design:paramtypes", [ioredis_1.default])
], RedisService);
//# sourceMappingURL=redis.service.js.map