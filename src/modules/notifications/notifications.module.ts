import { Module } from '@nestjs/common';
import { NotificationController } from './controller/notifications.controller';
import { NotificationRepository } from './repository/notifications.repository';
import { NotificationService } from './service/notifications.service';
import { UserRepository } from '../auth/repository/user.repository';

@Module({
  imports: [],
  controllers: [NotificationController],
  providers: [NotificationService, NotificationRepository, UserRepository],
  exports: [NotificationService, NotificationRepository],
})
export class NotificationModule {}
