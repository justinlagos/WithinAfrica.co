import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DomainModule } from './modules/domain.module';
import { CoreModule } from './libs/core/core.module';
import { SeederModule } from './seed/seeder.module';

@Module({
  imports: [DomainModule, CoreModule, SeederModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
