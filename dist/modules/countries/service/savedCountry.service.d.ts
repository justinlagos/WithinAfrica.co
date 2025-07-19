import { User } from 'src/modules/auth/entity/user.entity';
import { SaveCountryDto } from '../dto/save-country-dto';
export declare class SavedCountryService {
    private logger;
    constructor();
    private readonly savedCountryRepository;
    saveCountry(saveCountryDto: SaveCountryDto, user: User): Promise<import("../entity/saved-countries.entity").SavedCountry>;
    getUserSavedCountries(user: User): Promise<{
        savedCountries: import("../entity/saved-countries.entity").SavedCountry[];
        totalCount: number;
    }>;
    removeSavedCountry(countryCode: string, user: User): Promise<{
        message: string;
    }>;
    checkIfCountryIsSaved(countryCode: string, user: User): Promise<{
        isSaved: boolean;
        savedAt: Date;
    }>;
    getSavedCountryDetails(countryCode: string, user: User): Promise<import("../entity/saved-countries.entity").SavedCountry>;
}
