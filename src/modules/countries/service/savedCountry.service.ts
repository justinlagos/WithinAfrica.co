import { Inject, Injectable, Logger } from '@nestjs/common';
import { User } from 'src/modules/auth/entity/user.entity';
import { SavedCountryRepository } from '../repository/savedCountry.repository';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { SaveCountryDto } from '../dto/save-country-dto';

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
      const existingSavedCountry =
        await this.savedCountryRepository.findByCountryAndUser(
          saveCountryDto.countryCode,
          user.id,
        );

      if (existingSavedCountry) {
        throw new Error('Country is already saved');
      }

      const savedCountry = this.savedCountryRepository.create({
        ...saveCountryDto,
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
