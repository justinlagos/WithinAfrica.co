import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';
import { ExtraToolkitController } from './controller/extratoolkit.controller';
import { ToolkitController } from './controller/toolkit.controller';
import { SavedToolKitRepository } from './repository/saved-toolkit-repository';
import { ToolkitRepository } from './repository/toolkit.repository';
import { ExtraToolkitService } from './service/extra-toolkit.service';
import { ToolkitService } from './service/toolkit.service';

import { VisaRepository } from '../visa/repository/visa.repository';

@Module({
  imports: [SharedModule],
  controllers: [ToolkitController, ExtraToolkitController],
  providers: [
    ToolkitService,
    ToolkitRepository,
    ExtraToolkitService,

    VisaRepository,

    SavedToolKitRepository,
  ],
})
export class ToolkitModule {}
