import {
  ConflictException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { User } from 'src/modules/auth/entity/user.entity';
import { SavedCountryRepository } from '../repository/savedCountry.repository';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { SaveCountryDto } from '../dto/save-country-dto';
import { africanCountries } from 'src/libs/common/countries/african-countries';

@Injectable()
export class SavedCountryService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(SavedCountryService.name);
  }

  @Inject()
  private readonly savedCountryRepository: SavedCountryRepository;

  async saveCountry(saveCountryDto: SaveCountryDto, user: User) {
    try {
      // Check if country is already saved by this user
      const existingSavedCountry = await this.savedCountryRepository.findOne({
        where: {
          countryCode: saveCountryDto.countryCode,
          userId: user.id,
        },
      });

      if (existingSavedCountry) {
        throw new ConflictException('Country is already saved');
      }

      // Find country details from your country data
      const countryDetails = africanCountries.find(
        (country) =>
          country.code === saveCountryDto.countryCode ||
          country.alpha2 === saveCountryDto.countryCode ||
          country.alpha3 === saveCountryDto.countryCode,
      );

      if (!countryDetails) {
        throw new NotFoundException(
          `Country with code ${saveCountryDto.countryCode} not found`,
        );
      }

      // Prepare metadata with additional country information
      const metadata = {
        countryNames: countryDetails?.countryNames,
        regions: countryDetails?.regions,
        states: countryDetails?.states,
        alpha2: countryDetails?.alpha2,
        alpha3: countryDetails?.alpha3,
        status: countryDetails?.status,
        numeric: countryDetails?.numeric,
        officialName: countryDetails?.officialName,
        nativeName: countryDetails?.nativeName,
        currencies: countryDetails?.currencies,
        currencyName: countryDetails?.currencyName,
        currency: countryDetails?.currency,
        currencySymbol: countryDetails?.currencySymbol,
        languages: countryDetails?.languages,
        capital: countryDetails?.capital,
        subregion: countryDetails?.subregion,
        continent: countryDetails?.continent,
        latitude: countryDetails?.latitude,
        longitude: countryDetails?.longitude,
        latlng: countryDetails?.latlng,
        area: countryDetails?.area,
        population: countryDetails?.population,
        countryCallingCodes: countryDetails?.countryCallingCodes,
        ioc: countryDetails?.ioc,
        borders: countryDetails?.borders,
        timezones: countryDetails?.timezones,
        tld: countryDetails?.tld,
        unMember: countryDetails?.unMember,
        independent: countryDetails?.independent,
        landlocked: countryDetails?.landlocked,
        region: countryDetails?.region,
        flag: countryDetails?.emoji,
        wikiLink: `https://en.wikipedia.org/wiki/${countryDetails.name.replace(
          /\s+/g,
          '_',
        )}`,
        populationDensity: countryDetails?.population
          ? (countryDetails?.area / countryDetails?.population).toFixed(2)
          : 'N/A',
      };

      // Create saved country with auto-populated details
      const savedCountry = this.savedCountryRepository.create({
        countryName: countryDetails.name,
        countryCode: countryDetails.code,
        region: countryDetails.region,
        flagUrl: `https://flagcdn.com/w80/${countryDetails.code.toLowerCase()}.png`,
        description: `${countryDetails.name} - ${countryDetails.officialName}`,
        metadata: metadata,
        userId: user.id,
        savedAt: new Date(),
      });

      const result = await this.savedCountryRepository.save(savedCountry);
      return result;
    } catch (error) {
      this.logger.error('Error saving country:', error);
      handleErrorCatch(error);
    }
  }

  async getUserSavedCountries(user: User) {
    try {
      const savedCountries =
        await this.savedCountryRepository.findUserSavedCountries(user.id);
      const totalCount =
        await this.savedCountryRepository.countUserSavedCountries(user.id);
      return {
        savedCountries,
        totalCount,
      };
    } catch (error) {
      this.logger.error('Error fetching saved countries:', error);
      handleErrorCatch(error);
    }
  }

  async removeSavedCountry(countryCode: string, user: User) {
    try {
      const savedCountry =
        await this.savedCountryRepository.findByCountryAndUser(
          countryCode,
          user.id,
        );

      if (!savedCountry) {
        throw new Error('Saved country not found');
      }

      const result = await this.savedCountryRepository.deleteSavedCountry(
        countryCode,
        user.id,
      );

      if (!result.status) {
        throw new Error('Failed to remove saved country');
      }

      return { message: 'Country removed from saved list successfully' };
    } catch (error) {
      this.logger.error('Error removing saved country:', error);
      handleErrorCatch(error);
    }
  }

  async checkIfCountryIsSaved(countryCode: string, user: User) {
    try {
      const savedCountry =
        await this.savedCountryRepository.findByCountryAndUser(
          countryCode,
          user.id,
        );

      return {
        isSaved: !!savedCountry,
        savedAt: savedCountry?.savedAt || null,
      };
    } catch (error) {
      this.logger.error('Error checking if country is saved:', error);
      handleErrorCatch(error);
    }
  }

  async getSavedCountryDetails(countryCode: string, user: User) {
    try {
      const savedCountry =
        await this.savedCountryRepository.findByCountryAndUser(
          countryCode,
          user.id,
        );

      if (!savedCountry) {
        throw new Error('Saved country not found');
      }

      return savedCountry;
    } catch (error) {
      this.logger.error('Error fetching saved country details:', error);
      handleErrorCatch(error);
    }
  }
}
