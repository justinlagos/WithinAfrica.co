import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './db/database.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    EventEmitterModule.forRoot(),
  ],
})
export class CoreModule {}
