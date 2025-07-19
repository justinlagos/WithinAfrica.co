import { FirebaseAuthService } from 'src/libs/infra/auth/firebase-auth.service';
import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { GoogleAuthDto } from '../dto/google-auth.dto';
import { LoginRequestDto } from '../dto/login-request.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';
import { SignUpDto } from '../dto/signup.dto';
import { AuthService } from '../services/auth.service';
export declare class AuthController {
    private readonly authService;
    private readonly firebaseAuthService;
    constructor(authService: AuthService, firebaseAuthService: FirebaseAuthService);
    createUser(signUpDto: SignUpDto): Promise<{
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
                role: import("../../../libs/common").UserRole;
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
    login(loginRequestDto: LoginRequestDto): Promise<{
        message: string;
        data: {
            token: string;
            user: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                role: import("../../../libs/common").UserRole;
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
    forgotPassword({ email }: ForgotPasswordDto): Promise<{
        message: string;
        data: {};
    }>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    authenticateWithGoogle(googleAuthDto: GoogleAuthDto): Promise<{
        message: string;
        token: string;
        user: Partial<import("../entity/user.entity").User>;
    }>;
}
