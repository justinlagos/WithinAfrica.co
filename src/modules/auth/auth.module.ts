import { Module } from '@nestjs/common';
import { AuthController } from './controllers/auth.controller';
import { UserController } from './controllers/user.controller';
import { OtpRepository } from './repository/otp.repository';
import { UserRepository } from './repository/user.repository';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { FirebaseAuthService } from 'src/infra/auth/firebase-auth.service';
import { AdminController } from './controllers/admin.controller';
import { AdminService } from './services/admin.service';
import { VisaRepository } from '../visa/repository/visa.repository';
import { SharedModule } from 'src/shared/shared.module';
import { RentalRepository } from '../cars/repository/rental.repository';
import { FlightService } from '../flight/serice/flight.service';
import { HotelsService } from '../hotel/service/hotels.service';
import { FlightSearchRepository } from '../flight/repository/flight-search.repository';

@Module({
  imports: [SharedModule],
  controllers: [AuthController, UserController, AdminController],
  providers: [
    UserRepository,
    AuthService,
    UserService,
    OtpRepository,
    FlightService,
    HotelsService,
    FlightSearchRepository,
    FirebaseAuthService,
    AdminService,
    VisaRepository,
    RentalRepository,
  ],
})
export class AuthModule {}
