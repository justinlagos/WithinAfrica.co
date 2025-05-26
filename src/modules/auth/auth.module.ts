import { Module } from '@nestjs/common';
import { FirebaseAuthService } from 'src/infra/auth/firebase-auth.service';
import { SharedModule } from 'src/shared/shared.module';
import { RentalRepository } from '../cars/repository/rental.repository';
import { FlightModule } from '../flight/flight.module';
import { HotelModule } from '../hotel/hotel.module';
import { VisaRepository } from '../visa/repository/visa.repository';
import { AdminController } from './controllers/admin.controller';
import { AuthController } from './controllers/auth.controller';
import { UserController } from './controllers/user.controller';
import { OtpRepository } from './repository/otp.repository';
import { UserRepository } from './repository/user.repository';
import { AdminService } from './services/admin.service';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { CountryTipController } from 'src/modules/toolkits/controller/countrytip.controller';
import { CountryTipService } from 'src/modules/toolkits/service/country-tip.service';
import { CountryTipRepository } from '../toolkits/repository/country-tip.repository';
import { SavedTipRepository } from '../toolkits/repository/saved-tip.repository';
import { BlogRepository } from './repository/blog.repository';
@Module({
  imports: [SharedModule, FlightModule, HotelModule],
  controllers: [AuthController, UserController, AdminController, CountryTipController],
  providers: [
    UserRepository,
    AuthService,
    UserService,
    OtpRepository,
    FirebaseAuthService,
    AdminService,
    VisaRepository,
    RentalRepository,
    CountryTipRepository,
    CountryTipService,
    SavedTipRepository,
    BlogRepository
  ],
})
export class AuthModule {}
