"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const cors = require("cors");
const config_1 = require("./config");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const globalPrefix = '/api';
    app.enableVersioning({
        type: common_1.VersioningType.URI,
    });
    app.setGlobalPrefix(globalPrefix);
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true }));
    app.use(cors());
    app.enableCors({
        origin: '*',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Within Africa API')
        .setDescription('API documentation for Within Africa')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup(`${globalPrefix}/docs`, app, document);
    const port = config_1.Config.PORT || 3000;
    console.log(`Swagger UI is available at http://localhost:${port}${globalPrefix}/docs`);
    await app.listen(port);
}
bootstrap();
//# sourceMappingURL=main.js.map