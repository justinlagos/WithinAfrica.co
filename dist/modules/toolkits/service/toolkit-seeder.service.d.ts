import { ConfigService } from '@nestjs/config';
import { RedisService } from 'src/libs/common/middlewares/redis.service';
import { ToolkitRepository } from 'src/modules/toolkits/repository/toolkit.repository';
import { ToolkitDataPopulator } from 'src/modules/toolkits/service/toolkit-data-populator.service';
export declare class ToolkitSeederService {
    private readonly toolkitDataPopulator;
    private readonly redisService;
    private readonly configService;
    private readonly toolkitRepository;
    private readonly logger;
    private readonly countries;
    private readonly TOOLKIT_CACHE_PREFIX;
    private readonly CACHE_TTL;
    constructor(toolkitDataPopulator: ToolkitDataPopulator, redisService: RedisService, configService: ConfigService, toolkitRepository: ToolkitRepository);
    seedToolkitData(): Promise<void>;
    private cacheToolkitData;
    private delay;
}
