// import { Module, OnModuleInit } from '@nestjs/common';
// import { RedisModule } from 'src/libs/common/middlewares/redis.module';
// import { RedisService } from 'src/libs/common/middlewares/redis.service';
// import { OpenAiModule } from 'src/modules/openai/openai.module';
// import { OpenAiService } from 'src/modules/openai/service/openai.service';
// import { ToolkitRepository } from 'src/modules/toolkits/repository/toolkit.repository';
// import { ToolkitDataPopulator } from 'src/modules/toolkits/service/toolkit-data-populator.service';
// import { ToolkitSeederService } from '../../modules/toolkits/service/toolkit-seeder.service';
// import { SeederCommand } from './seeder-command';
// // import { ToolKitSeeder } from './toolkitseeder';

// @Module({
//   imports: [RedisModule, OpenAiModule],
//   providers: [
//     SeederCommand,
//     // ToolKitSeeder,
//     ToolkitSeederService,
//     ToolkitDataPopulator,
//     ToolkitRepository,
//     RedisService,
//     OpenAiService,
//   ],
// })
// export class SeederModule implements OnModuleInit {
//   constructor(
//     private readonly seederCommand: SeederCommand,
//     // private readonly toolkitSeeder: ToolKitSeeder,
//   ) {}

//   async onModuleInit(): Promise<void> {
//     // this.seederCommand.registerSeeder('toolkit', this.toolkitSeeder);
//     // await this.seederCommand.initSeeders(); // now safely runs after registration
//   }
// }
