import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';

import { CommunityTipController } from './controller/community-tip.controller';
import { CommunityTipsRepository } from './repository/community-tips-repository';
import { UserSavedCommunityTipRepository } from './repository/user-saved-community-tips-repository';
import { CommunityTipService } from './service/community-tips-service';
import { UserRepository } from '../auth/repository/user.repository';

@Module({
  imports: [SharedModule],
  controllers: [CommunityTipController],
  providers: [
    CommunityTipService,
    CommunityTipsRepository,
    UserSavedCommunityTipRepository,
    UserRepository,
  ],
})
export class CommunityTipModule {}
