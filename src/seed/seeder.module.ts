import { Module, OnModuleInit } from '@nestjs/common';
import { RedisService } from 'src/libs/common/middlewares/redis.service';
import { ToolkitRepository } from 'src/modules/toolkits/repository/toolkit.repository';
import { ToolkitDataPopulator } from 'src/modules/toolkits/service/toolkit-data-populator.service';
import { SeederCommand, ToolKitSeeder } from './seeder-command';
import { ToolkitSeederService } from './toolkit-seeder';
import { OpenAiService } from 'src/modules/openai/service/openai.service';
import { RedisModule } from 'src/libs/common/middlewares/redis.module';
import { OpenAiModule } from 'src/modules/openai/openai.module';
import { LocalTipsModule } from 'src/modules/local-tips/localtips.module';
import axios from 'axios';
import { Config } from 'src/config';

@Module({
  imports: [RedisModule, OpenAiModule, LocalTipsModule],
  providers: [
    SeederCommand,
    ToolKitSeeder,
    ToolkitSeederService,
    ToolkitDataPopulator,
    ToolkitRepository,
    RedisService,
    OpenAiService,
    {
      provide: 'PRIMARY_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENAI_BASE_URL,
          headers: {
            Authorization: `Bearer ${Config.OPENAI_API_KEY}`,
          },
        });
      },
    },
    {
      provide: 'FALLBACK_CLIENT',
      useFactory: () => {
        return axios.create({
          baseURL: Config.OPENAI_BASE_URL,
          headers: {
            Authorization: `Bearer ${Config.OPENAI_API_KEY}`,
          },
        });
      },
    },
  ],
})
export class SeederModule implements OnModuleInit {
  constructor(
    private readonly seederCommand: SeederCommand,
    private readonly toolkitSeeder: ToolKitSeeder,
  ) {}

  async onModuleInit(): Promise<void> {
    this.seederCommand.registerSeeder('toolkit', this.toolkitSeeder);
  }
}
