import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';

import { UserRepository } from '../auth/repository/user.repository';
import { CommunityTipController } from './controller/community-tip.controller';
import { CommunityTipsRepository } from './repository/community-tips-repository';

import { CommunityTipService } from './service/community-tips-service';

@Module({
  imports: [SharedModule],
  controllers: [CommunityTipController],
  providers: [CommunityTipService, CommunityTipsRepository, UserRepository],
})
export class CommunityTipModule {}
