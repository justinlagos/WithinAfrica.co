import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';
import { ExtraToolkitController } from './controller/extratoolkit.controller';
import { ToolkitController } from './controller/toolkit.controller';
import { SavedToolKitRepository } from './repository/saved-toolkit-repository';
import { ToolkitRepository } from './repository/toolkit.repository';
import { ExtraToolkitService } from './service/extra-toolkit.service';
import { ToolkitService } from './service/toolkit.service';

import { VisaRepository } from '../visa/repository/visa.repository';
import { ToolkitDataPopulator } from './service/toolkit-data-populator.service';
import { OpenAiModule } from '../openai/openai.module';

@Module({
  imports: [SharedModule, OpenAiModule],
  controllers: [ToolkitController, ExtraToolkitController],
  providers: [
    ToolkitService,
    ToolkitRepository,
    ExtraToolkitService,
    VisaRepository,
    ToolkitDataPopulator,
    SavedToolKitRepository,
  ],
})
export class ToolkitModule {}
