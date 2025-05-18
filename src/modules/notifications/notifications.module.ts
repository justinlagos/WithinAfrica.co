import { Module } from '@nestjs/common';
import { NotificationController } from './controller/notifications.controller';
import { NotificationRepository } from './repository/notifications.repository';
import { NotificationService } from './service/notifications.service';

@Module({
  imports: [],
  controllers: [NotificationController],
  providers: [NotificationService, NotificationRepository],
  exports: [NotificationService, NotificationRepository],
})
export class NotificationModule {}
