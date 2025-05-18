import { Module } from '@nestjs/common';
import { SavedCountryController } from './controller/saved-countries.controller';
import { SavedCountryService } from './service/savedCountry.service';
import { SavedCountryRepository } from './repository/savedCountry.repository';
import { UserRepository } from '../auth/repository/user.repository';

@Module({
  imports: [],
  controllers: [SavedCountryController],
  providers: [SavedCountryService, SavedCountryRepository, UserRepository],
  exports: [SavedCountryService, SavedCountryRepository],
})
export class SavedCountryModule {}
