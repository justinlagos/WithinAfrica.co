import { Module } from '@nestjs/common';
import { ToolkitController } from './controller/toolkit.controller';
import { ToolkitRepository } from './repository/toolkit.repository';
import { ToolkitService } from './service/toolkit.service';
import { ExtraToolkitController } from './controller/extratoolkit.controller';
import { ExtraToolkitService } from './service/extra-toolkit.service';
import { SharedModule } from 'src/shared/shared.module';

@Module({
  imports: [SharedModule],
  controllers: [ToolkitController, ExtraToolkitController],
  providers: [ToolkitService, ToolkitRepository, ExtraToolkitService],
})
export class ToolkitModule {}
