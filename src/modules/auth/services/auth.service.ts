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
import { FirebaseAuthService } from 'src/infra/auth/firebase-auth.service';
import { SignUpDto } from '../dto/signup.dto';
import { PasswordEncoder } from 'src/libs/common/password-encoder/password.encoder';
import { User } from '../entity/user.entity';
import { Config } from 'src/config';
import * as jwt from 'jsonwebtoken';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { UserRole } from 'src/libs/common';
import { LoginRequestDto } from '../dto/login-request.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';

@Injectable()
export class AuthService {
  private logger: Logger;
  constructor() {
    this.logger = new Logger();
  }

  @Inject()
  private readonly firebaseAuthService: FirebaseAuthService;

  // @Inject()
  // private readonly emailService: EmailService;

  @Inject()
  private readonly userRepository: UserRepository;

  @Inject()
  private readonly otpRepository: OtpRepository;

  @Inject()
  private readonly eventEmitter: EventEmitter2;

  async signUp({
    email,
    password,
    name,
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
        name,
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
      return {
        message: 'User created successfully',
        data: {
          token,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            nationality: user.nationality,
            travelInterests: user.travelInterests,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            role: user.role,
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
        throw new BadRequestException('Invalid password');
      }
      const token = this.signToken(user);
      return {
        message: 'Login successful',
        data: {
          token,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            nationality: user.nationality,
            travelInterests: user.travelInterests,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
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
          name: decodedToken.name,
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
          name: user.name,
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

      // const token = jwt.sign(
      //   {
      //     id: user.id,
      //     type: 'reset-password',
      //   },
      //   Config.JWT_SECRET,
      //   {
      //     expiresIn: '1h',
      //   },
      // );

      // await this.emailService.sendPasswordResetEmail({
      //   token,
      //   email,
      // });

      return {
        message: 'Password reset email sent',
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async resetPassword({ token, password }: ResetPasswordDto) {
    try {
      const decoded = jwt.verify(token, Config.JWT_SECRET) as {
        id: string;
        type: string;
      };

      const user = await this.userRepository.findOne({
        where: { id: decoded.id },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (decoded.type !== 'reset-password') {
        throw new BadRequestException('Invalid token');
      }

      const hashedPassword = await PasswordEncoder.hash(password);

      await this.userRepository.findOneAndUpdate(
        { id: decoded.id },
        { password: hashedPassword },
      );

      // this.eventEmitter.emit(
      //   Events.NOTIFICATIONS[NotificationType.RESET_PASSWORD],
      //   {
      //     user,
      //   },
      // );

      return {
        message: 'Password reset successfully',
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
