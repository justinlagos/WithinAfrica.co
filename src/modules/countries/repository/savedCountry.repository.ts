import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { SavedCountry } from '../entity/saved-countries.entity';

export class SavedCountryRepository extends BaseRepository<SavedCountry> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(SavedCountry));
  }

  async findUserSavedCountries(userId: string): Promise<SavedCountry[]> {
    return this.findAll({
      where: { userId },
      order: { savedAt: 'DESC' },
    });
  }

  async findByCountryAndUser(
    countryCode: string,
    userId: string,
  ): Promise<SavedCountry | null> {
    return this.findOne({
      where: { countryCode, userId },
    });
  }

  async deleteSavedCountry(countryCode: string, userId: string) {
    return this.delete({ countryCode, userId });
  }

  async countUserSavedCountries(userId: string): Promise<number> {
    return this.count({
      where: { userId },
    });
  }
}
