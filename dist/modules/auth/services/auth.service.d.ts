import { SignUpDto } from '../dto/signup.dto';
import { User } from '../entity/user.entity';
import { UserRole } from 'src/libs/common';
import { LoginRequestDto } from '../dto/login-request.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';
export declare class AuthService {
    private logger;
    constructor();
    private readonly firebaseAuthService;
    private readonly emailService;
    private readonly userRepository;
    private readonly otpRepository;
    private readonly eventEmitter;
    signUp({ email, password, firstName, lastName, nationality, travelInterests, adminToken, }: SignUpDto): Promise<{
        message: string;
        data: {
            token: string;
            user: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                nationality: string;
                travelInterests: string[];
                createdAt: Date;
                updatedAt: Date;
                role: UserRole;
                lastLoginAt: Date;
                lastSearchedCountry: string;
                isActive: boolean;
                emailNotificationsEnabled: boolean;
                travelAlertsEnabled: boolean;
                visaStatusUpdatesEnabled: boolean;
                travelTipsRecommendationsEnabled: boolean;
                newsletterEnabled: boolean;
                promotionalOffersEnabled: boolean;
            };
        };
    }>;
    login({ email, password }: LoginRequestDto): Promise<{
        message: string;
        data: {
            token: string;
            user: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                role: UserRole;
                nationality: string;
                travelInterests: string[];
                createdAt: Date;
                updatedAt: Date;
                lastLoginAt: Date;
                lastSearchedCountry: string;
                isActive: boolean;
                emailNotificationsEnabled: boolean;
                travelAlertsEnabled: boolean;
                visaStatusUpdatesEnabled: boolean;
                travelTipsRecommendationsEnabled: boolean;
                newsletterEnabled: boolean;
                promotionalOffersEnabled: boolean;
            };
        };
    }>;
    private signToken;
    authenticateWithGoogle(idToken: string): Promise<{
        token: string;
        user: Partial<User>;
    }>;
    forgotPassword(email: string): Promise<{
        message: string;
        data: {};
    }>;
    resetPassword({ token, password, email }: ResetPasswordDto): Promise<{
        message: string;
    }>;
}
