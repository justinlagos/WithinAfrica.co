"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const user_repository_1 = require("../repository/user.repository");
const otp_repository_1 = require("../repository/otp.repository");
const event_emitter_1 = require("@nestjs/event-emitter");
const firebase_auth_service_1 = require("../../../libs/infra/auth/firebase-auth.service");
const password_encoder_1 = require("../../../libs/common/password-encoder/password.encoder");
const config_1 = require("../../../config");
const jwt = require("jsonwebtoken");
const util_1 = require("../../../libs/common/helpers/util");
const common_2 = require("../../../libs/common");
const email_service_1 = require("../../../shared/email.service");
const typeorm_1 = require("typeorm");
let AuthService = class AuthService {
    constructor() {
        this.logger = new common_1.Logger();
    }
    async signUp({ email, password, firstName, lastName, nationality, travelInterests, adminToken, }) {
        try {
            const userExist = await this.userRepository.findOne({
                where: { email },
            });
            if (userExist) {
                throw new common_1.BadRequestException('User already exists');
            }
            const hashedPassword = await password_encoder_1.PasswordEncoder.hash(password);
            const user = await this.userRepository.create({
                email,
                password: hashedPassword,
                firstName,
                nationality,
                travelInterests,
                role: adminToken ? common_2.UserRole.ADMIN : common_2.UserRole.USER,
                isActive: true,
                lastLoginAt: null,
                oAuthUserId: null,
                lastSearchedCountry: null,
            });
            await this.userRepository.save(user);
            this.logger.log('User created successfully');
            const token = this.signToken(user);
            this.logger.log('Token created successfully');
            this.emailService.sendAccountCreationEmail({
                email,
                name: firstName + ' ' + lastName,
            });
            return {
                message: 'User created successfully',
                data: {
                    token,
                    user: {
                        id: user.id,
                        email: user.email,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        nationality: user.nationality,
                        travelInterests: user.travelInterests,
                        createdAt: user.createdAt,
                        updatedAt: user.updatedAt,
                        role: user.role,
                        lastLoginAt: user.lastLoginAt,
                        lastSearchedCountry: user.lastSearchedCountry,
                        isActive: user.isActive,
                        emailNotificationsEnabled: user.emailNotificationsEnabled,
                        travelAlertsEnabled: user.travelAlertsEnabled,
                        visaStatusUpdatesEnabled: user.visaStatusUpdatesEnabled,
                        travelTipsRecommendationsEnabled: user.travelTipsRecommendationsEnabled,
                        newsletterEnabled: user.newsletterEnabled,
                        promotionalOffersEnabled: user.promotionalOffersEnabled,
                    },
                },
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
            this.logger.error('Error creating user', error);
        }
    }
    async login({ email, password }) {
        this.logger.log('Login attempt');
        try {
            const user = await this.userRepository.findOne({
                where: { email, isActive: true },
            });
            if (!user) {
                throw new common_1.BadRequestException('User not found');
            }
            const isPasswordValid = await password_encoder_1.PasswordEncoder.compare(password, user.password);
            if (!isPasswordValid) {
                throw new common_1.BadRequestException('Invalid Credentials');
            }
            const token = this.signToken(user);
            return {
                message: 'Login successful',
                data: {
                    token,
                    user: {
                        id: user.id,
                        email: user.email,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        role: user.role,
                        nationality: user.nationality,
                        travelInterests: user.travelInterests,
                        createdAt: user.createdAt,
                        updatedAt: user.updatedAt,
                        lastLoginAt: new Date(),
                        lastSearchedCountry: user.lastSearchedCountry,
                        isActive: user.isActive,
                        emailNotificationsEnabled: user.emailNotificationsEnabled,
                        travelAlertsEnabled: user.travelAlertsEnabled,
                        visaStatusUpdatesEnabled: user.visaStatusUpdatesEnabled,
                        travelTipsRecommendationsEnabled: user.travelTipsRecommendationsEnabled,
                        newsletterEnabled: user.newsletterEnabled,
                        promotionalOffersEnabled: user.promotionalOffersEnabled,
                    },
                },
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
            this.logger.error('Error logging in', error);
        }
    }
    signToken(user) {
        return jwt.sign({
            id: user.id,
            email: user.email,
        }, config_1.Config.JWT_SECRET, {
            expiresIn: '7d',
        });
    }
    async authenticateWithGoogle(idToken) {
        try {
            const decodedToken = await this.firebaseAuthService.verifyToken(idToken);
            let user = await this.userRepository.findOne({
                where: { email: decodedToken.email },
            });
            if (user) {
                if (!user.oAuthUserId) {
                    throw new common_1.BadRequestException('Login with email and password');
                }
            }
            else {
                const createdUser = await this.userRepository.create({
                    email: decodedToken.email,
                    firstName: decodedToken.name,
                    lastName: decodedToken.name,
                    isActive: true,
                    password: null,
                    oAuthUserId: decodedToken.uid,
                });
                user = await this.userRepository.save(createdUser);
            }
            const token = this.signToken(user);
            return {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    firstName: user.firstName,
                },
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async forgotPassword(email) {
        try {
            const user = await this.userRepository.findOne({
                where: { email },
            });
            if (!user) {
                throw new common_1.NotFoundException('User not found');
            }
            const otp = (0, util_1.generateOTP)();
            const otpData = this.otpRepository.create({
                user: user,
                code: otp,
                type: common_2.OtpType.PASSWORD_RESET,
                expiresAt: new Date(Date.now() + 600000),
            });
            await this.otpRepository.save(otpData);
            this.emailService.sendPasswordResetEmail({
                otp,
                email,
            });
            return {
                message: 'Password reset email sent',
                data: {},
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async resetPassword({ token, password, email }) {
        try {
            const user = await this.userRepository.findOne({
                where: { email: email },
            });
            if (!user) {
                throw new common_1.NotFoundException('User not found');
            }
            const validOtp = await this.otpRepository.findOne({
                where: {
                    user: { id: user.id },
                    code: token,
                    type: common_2.OtpType.PASSWORD_RESET,
                    expiresAt: (0, typeorm_1.MoreThan)(new Date()),
                },
            });
            if (!validOtp) {
                throw new common_1.BadRequestException('Invalid or expired OTP');
            }
            const hashedPassword = await password_encoder_1.PasswordEncoder.hash(password);
            user.password = hashedPassword;
            user.isActive = true;
            user.lastLoginAt = new Date();
            await this.userRepository.save(user);
            await this.otpRepository.remove(validOtp);
            return {
                message: 'Password reset successfully',
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.AuthService = AuthService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", firebase_auth_service_1.FirebaseAuthService)
], AuthService.prototype, "firebaseAuthService", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", email_service_1.EmailService)
], AuthService.prototype, "emailService", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", user_repository_1.UserRepository)
], AuthService.prototype, "userRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", otp_repository_1.OtpRepository)
], AuthService.prototype, "otpRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", event_emitter_1.EventEmitter2)
], AuthService.prototype, "eventEmitter", void 0);
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AuthService);
//# sourceMappingURL=auth.service.js.map