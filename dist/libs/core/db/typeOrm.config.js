"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm = require("typeorm");
const path = require("path");
const config_1 = require("../../../config");
exports.default = new typeorm.DataSource({
    type: 'postgres',
    host: config_1.Config.DATABASE_HOST,
    port: config_1.Config.DATABASE_PORT,
    username: config_1.Config.DATABASE_USER,
    password: config_1.Config.DATABASE_PASSWORD,
    database: config_1.Config.DATABASE_NAME,
    entities: ['dist/**/*.entity{.ts,.js}'],
    migrations: [path.join(__dirname, './migrations/*{.ts,.js}')],
    logging: false,
    synchronize: true,
    ssl: {
        rejectUnauthorized: false,
    },
});
//# sourceMappingURL=typeOrm.config.js.map