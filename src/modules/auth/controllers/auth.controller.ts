import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { FirebaseAuthService } from 'src/libs/infra/auth/firebase-auth.service';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { GoogleAuthDto } from '../dto/google-auth.dto';
import { LoginRequestDto } from '../dto/login-request.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';
import { SignUpDto } from '../dto/signup.dto';
import { AuthService } from '../services/auth.service';

@Controller({
  path: 'auth',
  version: '1',
})
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly firebaseAuthService: FirebaseAuthService,
  ) {}

  @Post('register')
  async createUser(@Body() signUpDto: SignUpDto) {
    return await this.authService.signUp(signUpDto);
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() loginRequestDto: LoginRequestDto) {
    return await this.authService.login(loginRequestDto);
  }

  @Post('forgot-password')
  @HttpCode(200)
  async forgotPassword(@Body() { email }: ForgotPasswordDto) {
    if (!email) {
      throw new Error('Email is required');
    }
    return await this.authService.forgotPassword(email);
  }

  @Post('reset-password')
  @HttpCode(200)
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return await this.authService.resetPassword(resetPasswordDto);
  }

  @Post('google')
  async authenticateWithGoogle(@Body() googleAuthDto: GoogleAuthDto) {
    const { idToken } = googleAuthDto;

    try {
      const { token, user } =
        await this.authService.authenticateWithGoogle(idToken);

      return {
        message: 'Authentication successful',
        token,
        user,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
