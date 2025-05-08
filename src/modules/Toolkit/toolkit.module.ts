import { Module } from '@nestjs/common';
import { ToolkitController } from './controller/toolkit.controller';
import { ToolkitRepository } from './repository/toolkit.repository';
import { ToolkitService } from './service/toolkit.service';

@Module({
  imports: [],
  controllers: [ToolkitController],
  providers: [ToolkitService, ToolkitRepository],
})
export class ToolkitModule {}
