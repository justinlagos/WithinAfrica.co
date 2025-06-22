import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { UserRepository } from '../repository/user.repository';
import { OtpRepository } from '../repository/otp.repository';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { FirebaseAuthService } from 'src/libs/infra/auth/firebase-auth.service';
import { SignUpDto } from '../dto/signup.dto';
import { PasswordEncoder } from 'src/libs/common/password-encoder/password.encoder';
import { User } from '../entity/user.entity';
import { Config } from 'src/config';
import * as jwt from 'jsonwebtoken';
import { generateOTP, handleErrorCatch } from 'src/libs/common/helpers/util';
import { OtpType, UserRole } from 'src/libs/common';
import { LoginRequestDto } from '../dto/login-request.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';
import { EmailService } from 'src/shared/email.service';
import { MoreThan } from 'typeorm';

@Injectable()
export class AuthService {
  private logger: Logger;
  constructor() {
    this.logger = new Logger();
  }

  @Inject()
  private readonly firebaseAuthService: FirebaseAuthService;

  @Inject()
  private readonly emailService: EmailService;

  @Inject()
  private readonly userRepository: UserRepository;

  @Inject()
  private readonly otpRepository: OtpRepository;

  @Inject()
  private readonly eventEmitter: EventEmitter2;

  async signUp({
    email,
    password,
    firstName,
    lastName,
    nationality,
    travelInterests,
    adminToken,
  }: SignUpDto) {
    try {
      const userExist = await this.userRepository.findOne({
        where: { email },
      });
      if (userExist) {
        throw new BadRequestException('User already exists');
      }
      const hashedPassword = await PasswordEncoder.hash(password);
      const user = await this.userRepository.create({
        email,
        password: hashedPassword,
        firstName,
        nationality,
        travelInterests,
        role: adminToken ? UserRole.ADMIN : UserRole.USER,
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
            travelTipsRecommendationsEnabled:
              user.travelTipsRecommendationsEnabled,
            newsletterEnabled: user.newsletterEnabled,
            promotionalOffersEnabled: user.promotionalOffersEnabled,
          },
        },
      };
    } catch (error) {
      handleErrorCatch(error);
      this.logger.error('Error creating user', error);
    }
  }

  async login({ email, password }: LoginRequestDto) {
    this.logger.log('Login attempt');

    try {
      const user = await this.userRepository.findOne({
        where: { email, isActive: true },
      });
      if (!user) {
        throw new BadRequestException('User not found');
      }
      const isPasswordValid = await PasswordEncoder.compare(
        password,
        user.password,
      );
      if (!isPasswordValid) {
        throw new BadRequestException('Invalid Credentials');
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
            travelTipsRecommendationsEnabled:
              user.travelTipsRecommendationsEnabled,
            newsletterEnabled: user.newsletterEnabled,
            promotionalOffersEnabled: user.promotionalOffersEnabled,
          },
        },
      };
    } catch (error) {
      handleErrorCatch(error);
      this.logger.error('Error logging in', error);
    }
  }

  private signToken(user: User) {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      Config.JWT_SECRET,
      {
        expiresIn: '7d',
      },
    );
  }

  async authenticateWithGoogle(
    idToken: string,
  ): Promise<{ token: string; user: Partial<User> }> {
    try {
      const decodedToken = await this.firebaseAuthService.verifyToken(idToken);
      let user = await this.userRepository.findOne({
        where: { email: decodedToken.email },
      });

      if (user) {
        if (!user.oAuthUserId) {
          throw new BadRequestException('Login with email and password');
        }
      } else {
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
      // Generate a JWT token
      const token = this.signToken(user);
      return {
        token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
        },
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async forgotPassword(email: string) {
    try {
      const user = await this.userRepository.findOne({
        where: { email },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      const otp = generateOTP();
      const otpData = this.otpRepository.create({
        user: user,
        code: otp,
        type: OtpType.PASSWORD_RESET,
        expiresAt: new Date(Date.now() + 600000),
      });
      await this.otpRepository.save(otpData);

      this.emailService.sendPasswordResetEmail({
        otp,
        email,
        // resetLink: `${Config.FRONTEND_URL}/auth/reset-password?token=${otpData.code}`,
      });

      return {
        message: 'Password reset email sent',
        data: {},
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async resetPassword({ token, password, email }: ResetPasswordDto) {
    try {
      const user = await this.userRepository.findOne({
        where: { email: email },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }
      const validOtp = await this.otpRepository.findOne({
        where: {
          user: { id: user.id },
          code: token,
          type: OtpType.PASSWORD_RESET,
          expiresAt: MoreThan(new Date()),
        },
      });
      if (!validOtp) {
        throw new BadRequestException('Invalid or expired OTP');
      }
      const hashedPassword = await PasswordEncoder.hash(password);
      user.password = hashedPassword;
      user.isActive = true;
      user.lastLoginAt = new Date();
      await this.userRepository.save(user);

      await this.otpRepository.remove(validOtp);

      return {
        message: 'Password reset successfully',
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
