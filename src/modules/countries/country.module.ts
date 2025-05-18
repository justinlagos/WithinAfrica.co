import { Module } from '@nestjs/common';
import { SavedCountryController } from './controller/saved-countries.controller';
import { SavedCountryService } from './service/savedCountry.service';
import { SavedCountryRepository } from './repository/savedCountry.repository';

@Module({
  imports: [],
  controllers: [SavedCountryController],
  providers: [SavedCountryService, SavedCountryRepository],
  exports: [SavedCountryService, SavedCountryRepository],
})
export class SavedCountryModule {}
