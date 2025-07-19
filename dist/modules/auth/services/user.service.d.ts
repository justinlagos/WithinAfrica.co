import { ChangePasswordDto } from '../dto/change-password.dto';
import { UpdateNotificationPreferencesDto } from '../dto/update-notifications.dto';
import { UpdateUserDto } from '../dto/update-user-dto';
import { UserToolkitDto } from '../dto/user-toolkit.dto';
import { User } from '../entity/user.entity';
export declare class UserService {
    private logger;
    constructor();
    private readonly hotelRepository;
    private readonly userRepository;
    private readonly flightBookingRepo;
    private readonly visaRepository;
    private readonly tkRepo;
    getAuthenticatedUser(user: User): Promise<User>;
    updateUser(data: UpdateUserDto, user: User): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        savedCountries: import("../../countries/entity/saved-countries.entity").SavedCountry[];
        savedLocalTips: string[];
        savedToolkit: import("../../toolkits/entity/saved-toolkits.entity").UserSavedToolkit[];
        emailNotificationsEnabled: boolean;
        travelAlertsEnabled: boolean;
        visaStatusUpdatesEnabled: boolean;
        travelTipsRecommendationsEnabled: boolean;
        promotionalOffersEnabled: boolean;
        newsletterEnabled: boolean;
        createdAt: Date;
        updatedAt: Date;
        nationality: string;
        travelInterests: string[];
        lastSearchedCountry: string;
        isActive: boolean;
        role: import("src/libs/common").UserRole;
        lastLoginAt: Date;
    }>;
    changePassword(data: ChangePasswordDto, user: User): Promise<{
        id: string;
        email: string;
    }>;
    getDashboard(user: User): Promise<{
        visaCount: number;
        acceptedVisaCount: number;
        rejectedVisaCount: number;
        savedCountriesCount: number;
        flightsCount: number;
        upComingVisaCount: number;
        lastSearchedCountry: string;
        travelInterests: string[];
        bookedHotelsCount: number;
        upcomingFlightsCount: number;
        upcomingFlights: {
            bookingReference: string;
            departureTime: string;
        }[];
    }>;
    getUserNotificationsPreferences(user: User): Promise<{
        emailNotificationsEnabled: boolean;
        travelAlertsEnabled: boolean;
        visaStatusUpdatesEnabled: boolean;
        travelTipsRecommendationsEnabled: boolean;
        promotionalOffersEnabled: boolean;
        newsletterEnabled: boolean;
    }>;
    updateUserNotificationsPreferences(updatePreferencesDto: UpdateNotificationPreferencesDto, user: User): Promise<User>;
    getUserSavedToolkits(user: User): Promise<import("../../toolkits/entity/saved-toolkits.entity").UserSavedToolkit[]>;
    getUserSavedLocalTips(user: User): Promise<string[]>;
    createToolkit(user: User, dto: UserToolkitDto): Promise<any>;
    listToolkits(user: User): Promise<any>;
    getToolkit(user: User, id: string): Promise<any>;
    getDownloadUrl(user: User, id: string): Promise<string | null>;
    updateToolkit(user: User, id: string, dto: UserToolkitDto): Promise<any>;
    deleteToolkit(user: User, id: string): Promise<void>;
}
