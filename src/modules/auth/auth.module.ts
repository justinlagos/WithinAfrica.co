import { Module } from '@nestjs/common';
import { AuthController } from './controllers/auth.controller';
import { UserController } from './controllers/user.controller';
import { OtpRepository } from './repository/otp.repository';
import { UserRepository } from './repository/user.repository';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';

@Module({
  imports: [],
  controllers: [AuthController, UserController],
  providers: [UserRepository, AuthService, UserService, OtpRepository],
})
export class AuthModule {}
