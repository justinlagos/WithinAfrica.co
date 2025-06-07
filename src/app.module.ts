import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoreModule } from './libs/core/core.module';
import { DomainModule } from './modules/domain.module';

@Module({
  imports: [DomainModule, CoreModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
