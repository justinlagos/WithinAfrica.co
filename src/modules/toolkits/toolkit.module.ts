import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';
import { ExtraToolkitController } from './controller/extratoolkit.controller';
import { ToolkitController } from './controller/toolkit.controller';
import { ToolkitRepository } from './repository/toolkit.repository';
import { ExtraToolkitService } from './service/extra-toolkit.service';
import { ToolkitService } from './service/toolkit.service';
import { SavedToolKitRepository } from './repository/saved-toolkit-repository';
import { CountryTipService } from './service/country-tip.service';
import { CountryTipController } from './controller/countrytip.controller';
import { CountryTipRepository } from './repository/country-tip.repository';
import { VisaRepository } from '../visa/repository/visa.repository';
import {SavedTipRepository} from 'src/modules/toolkits/repository/saved-tip.repository';
@Module({
  imports: [SharedModule, ],
  controllers: [ToolkitController, ExtraToolkitController, CountryTipController],
  providers: [
    ToolkitService,
    ToolkitRepository,
    ExtraToolkitService,
    CountryTipRepository,
    VisaRepository,
    CountryTipService,
    SavedToolKitRepository,
    SavedTipRepository,
  ],
})
export class ToolkitModule {}
