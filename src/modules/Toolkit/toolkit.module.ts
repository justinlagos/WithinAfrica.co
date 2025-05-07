import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ToolkitEntry } from './entity/toolkit.entity';
import { ToolkitService } from './service/toolkit.service';
import { ToolkitController } from './controller/toolkit.controller';
import { ToolkitRepository } from './repository/toolkit.repository';

@Module({
    imports: [
    ],
    controllers: [ToolkitController],
    providers: [
      ToolkitService,
      ToolkitRepository, 
    ],
  })
  export class ToolkitModule {}
