import { BaseResponse } from 'src/libs/core/base/base.response';
import { User } from 'src/modules/auth/entity/user.entity';
import { SaveCountryDto } from '../dto/save-country-dto';
import { SavedCountryService } from '../service/savedCountry.service';
export declare class SavedCountryController {
    private readonly savedCountryService;
    constructor(savedCountryService: SavedCountryService);
    saveCountry(saveCountryDto: SaveCountryDto, user: User): Promise<BaseResponse<import("../entity/saved-countries.entity").SavedCountry>>;
    getUserSavedCountries(user: User): Promise<BaseResponse<{
        savedCountries: import("../entity/saved-countries.entity").SavedCountry[];
        totalCount: number;
    }>>;
    getSavedCountryDetails(countryCode: string, user: User): Promise<BaseResponse<import("../entity/saved-countries.entity").SavedCountry>>;
    checkIfCountryIsSaved(countryCode: string, user: User): Promise<BaseResponse<{
        isSaved: boolean;
        savedAt: Date;
    }>>;
    removeSavedCountry(countryCode: string, user: User): Promise<BaseResponse<{
        message: string;
    }>>;
}
