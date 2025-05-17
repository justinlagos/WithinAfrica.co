// src/modules/local-tips/localtips.module.ts
import { Module } from '@nestjs/common';
import { UserRepository } from '../auth/repository/user.repository';
import { OpenAiModule } from '../openai/openai.module';
import { OpenAiService } from '../openai/service/openai.service';
import { LocalTipsController } from './controller/local-tips.controller';
import { LocalTipsRepository } from './repository/local-tips.repository';
import { LocalTipsService } from './service/local-tips.service';

@Module({
  imports: [OpenAiModule],
  controllers: [LocalTipsController],
  providers: [
    LocalTipsService,
    OpenAiService,
    LocalTipsRepository,
    UserRepository,
  ],
})
export class LocalTipsModule {}
