import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedModule } from 'src/shared/shared.module';
import { CommunityTipController } from './controller/community-tip.controller';
import { CommunityTips } from './entity/community-tips.entity';
import { CommunityTipsRepository } from './repository/community-tips-repository';

import { CommunityTipService } from './service/community-tips-service';
import { UserRepository } from '../auth/repository/user.repository';

@Module({
  imports: [
    SharedModule,],
  controllers: [CommunityTipController],
  providers: [
    CommunityTipService,
    CommunityTipsRepository,
    UserRepository,
  ],
})
export class CommunityTipModule {}
