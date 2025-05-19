import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';
import { ExtraToolkitController } from './controller/extratoolkit.controller';
import { ToolkitController } from './controller/toolkit.controller';
import { ToolkitRepository } from './repository/toolkit.repository';
import { ExtraToolkitService } from './service/extra-toolkit.service';
import { ToolkitService } from './service/toolkit.service';
import { SavedToolKitRepository } from './repository/saved-toolkit-repository';

@Module({
  imports: [SharedModule],
  controllers: [ToolkitController, ExtraToolkitController],
  providers: [
    ToolkitService,
    ToolkitRepository,
    ExtraToolkitService,
    SavedToolKitRepository,
  ],
})
export class ToolkitModule {}
