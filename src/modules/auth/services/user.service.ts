import { Inject, Injectable, Logger } from '@nestjs/common';
import { UserRepository } from '../repository/user.repository';
import { User } from '../entity/user.entity';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { UpdateUserDto } from '../dto/update-user-dto';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { PasswordEncoder } from 'src/libs/common/password-encoder/password.encoder';
import { VisaRepository } from 'src/modules/visa/repository/visa.repository';
import { FlightService } from 'src/modules/flight/serice/flight.service';

@Injectable()
export class UserService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(UserService.name);
  }

  @Inject()
  private readonly userRepository: UserRepository;

  @Inject()
  private readonly visaRepository: VisaRepository;

  @Inject()
  private readonly flightService: FlightService;

  async getAuthenticatedUser(user: User) {
    try {
      return this.userRepository.findOne({
        where: { id: user.id },
        select: [
          'id',
          'email',
          'lastSearchedCountry',
          'name',
          'isActive',
          'nationality',
          'travelInterests',
          'role',
          'lastLoginAt',
        ],
      });
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async updateUser(data: UpdateUserDto, user: User) {
    try {
      const updatedUser = await this.userRepository.findOneAndUpdate(
        { id: user.id },
        data,
      );

      return {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        nationality: updatedUser.nationality,
        travelInterests: updatedUser.travelInterests,
        lastSearchedCountry: updatedUser.lastSearchedCountry,
        isActive: updatedUser.isActive,
        role: updatedUser.role,
        lastLoginAt: updatedUser.lastLoginAt,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async changePassword(data: ChangePasswordDto, user: User) {
    try {
      const { oldPassword, newPassword, confirmPassword } = data;

      if (newPassword !== confirmPassword) {
        throw new Error('New password and confirmation do not match');
      }

      const userExist = await this.userRepository.findOne({
        where: { id: user.id },
      });

      if (!userExist) {
        throw new Error('User not found');
      }

      const isMatch = await PasswordEncoder.compare(
        oldPassword,
        userExist.password,
      );
      if (!isMatch) {
        throw new Error('Old password is incorrect');
      }

      const hashedPassword = await PasswordEncoder.hash(newPassword);
      userExist.password = hashedPassword;

      const updatedUser = await this.userRepository.save(userExist);

      return { id: updatedUser.id, email: updatedUser.email };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
  async getDashboard(user: User) {
    //USER DASHBOARD should have number of visa applications, flights booked, number of favourite countries, number of travel interests, number of saved countries, number of saved cities, number of saved hotels, number of saved flights, number of saved visa applications
    try {
      const userExist = await this.userRepository.findOne({
        where: { id: user.id },
      });
      if (!userExist) {
        throw new Error('User not found');
      }
      const visaCount = await this.visaRepository.count({
        where: { email: user.email },
      });

      //count flights
      //call upcoming flights
      const flightsCount = 2;

      return {
        visaCount: visaCount || 0,
        savedCountries: userExist.savedCountries.length || 0,
        flightsCount: flightsCount || 0,
        lastSearchedCountry: userExist.lastSearchedCountry,
        travelInterests: userExist.travelInterests,
        // flightCountUpcoming: userExist.flightCountUpcoming,
        // flights: userExist.flights,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
}
