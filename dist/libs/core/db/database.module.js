"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseModule = void 0;
const common_1 = require("@nestjs/common");
const path = require("path");
const typeorm = require("typeorm");
const config_1 = require("../../../config");
function onModuleDestroy(thing, callback) {
    return new Proxy(thing, {
        get(target, property) {
            if (property === 'onModuleDestroy') {
                return () => callback(thing);
            }
            return target[property];
        },
    });
}
const databaseProvider = {
    provide: typeorm.Connection,
    useFactory: async () => {
        try {
            const conn = new typeorm.DataSource({
                type: 'postgres',
                host: config_1.Config.DATABASE_HOST,
                port: config_1.Config.DATABASE_PORT,
                username: config_1.Config.DATABASE_USER,
                password: config_1.Config.DATABASE_PASSWORD,
                database: config_1.Config.DATABASE_NAME,
                entities: ['dist/**/*.entity{.ts,.js}'],
                migrations: [path.join(__dirname, './migrations/*{.ts,.js}')],
                logging: false,
                synchronize: config_1.Config.DATABASE_SYNC,
                ssl: {
                    rejectUnauthorized: false,
                },
            });
            await conn.initialize();
            console.log('[DB] PostgreSQL connection established');
            return onModuleDestroy(conn, (c) => c.destroy());
        }
        catch (error) {
            console.error('[DB ERROR] Failed to initialize database connection');
            console.error(error.message || error);
            throw error;
        }
    },
};
const entityManagerProvider = {
    provide: typeorm.EntityManager,
    useFactory: async (cxn) => {
        if (!cxn.isInitialized) {
            await cxn.initialize();
        }
        const manager = cxn.createEntityManager();
        return onModuleDestroy(manager, (m) => m.release());
    },
    inject: [typeorm.Connection],
};
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [databaseProvider, entityManagerProvider],
        exports: [databaseProvider, entityManagerProvider],
    })
], DatabaseModule);
//# sourceMappingURL=database.module.js.map