import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { SavedCountry } from '../entity/saved-countries.entity';
export declare class SavedCountryRepository extends BaseRepository<SavedCountry> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
    findUserSavedCountries(userId: string): Promise<SavedCountry[]>;
    findByCountryAndUser(countryCode: string, userId: string): Promise<SavedCountry | null>;
    deleteSavedCountry(countryCode: string, userId: string): Promise<{
        status: boolean;
    }>;
    countUserSavedCountries(userId: string): Promise<number>;
}
