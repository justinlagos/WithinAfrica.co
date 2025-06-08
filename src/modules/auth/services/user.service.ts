import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { BookingStatus, VisaStatus } from 'src/libs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { PasswordEncoder } from 'src/libs/common/password-encoder/password.encoder';
import { FlightBookingRepository } from 'src/modules/flight/repository/flight-booking.repository';
import { HotelRepository } from 'src/modules/hotel/repository/hotels.repository';
import { VisaRepository } from 'src/modules/visa/repository/visa.repository';
import { UserToolkitRepository } from '../../toolkits/repository/user-toolkit.repository';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { UpdateNotificationPreferencesDto } from '../dto/update-notifications.dto';
import { UpdateUserDto } from '../dto/update-user-dto';
import { UserToolkitDto } from '../dto/user-toolkit.dto';
import { User } from '../entity/user.entity';
import { UserRepository } from '../repository/user.repository';

@Injectable()
export class UserService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(UserService.name);
  }

  @Inject()
  private readonly hotelRepository: HotelRepository;

  @Inject()
  private readonly userRepository: UserRepository;

  @Inject()
  private readonly flightBookingRepo: FlightBookingRepository;

  @Inject()
  private readonly visaRepository: VisaRepository;

  @Inject()
  private readonly tkRepo: UserToolkitRepository;

  async getAuthenticatedUser(user: User) {
    try {
      return this.userRepository.findOne({
        where: { id: user.id },
        select: [
          'id',
          'email',
          'lastSearchedCountry',
          'firstName',
          'lastName',
          'savedCountries',
          'savedLocalTips',
          'savedToolkit',
          'emailNotificationsEnabled',
          'travelAlertsEnabled',
          'visaStatusUpdatesEnabled',
          'travelTipsRecommendationsEnabled',
          'promotionalOffersEnabled',
          'newsletterEnabled',
          'lastSearchedCountry',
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

      if (!updatedUser) {
        throw new Error('User not found or could not be updated');
      }

      return {
        id: updatedUser.id,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        savedCountries: updatedUser.savedCountries,
        savedLocalTips: updatedUser.savedLocalTips,
        savedToolkit: updatedUser.savedToolkit,
        emailNotificationsEnabled: updatedUser.emailNotificationsEnabled,
        travelAlertsEnabled: updatedUser.travelAlertsEnabled,
        visaStatusUpdatesEnabled: updatedUser.visaStatusUpdatesEnabled,
        travelTipsRecommendationsEnabled:
          updatedUser.travelTipsRecommendationsEnabled,
        promotionalOffersEnabled: updatedUser.promotionalOffersEnabled,
        newsletterEnabled: updatedUser.newsletterEnabled,
        createdAt: updatedUser.createdAt,
        updatedAt: updatedUser.updatedAt,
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

      // Flights booked (total)
      const totalFlights = await this.flightBookingRepo.count({
        where: { userId: user.id },
      });

      // Upcoming flights
      const allBookings = await this.flightBookingRepo.findAll({
        where: { userId: user.id },
      });
      const now = new Date();
      const upcomingFlights = allBookings.filter(
        (b) => b.departureTime instanceof Date && b.departureTime > now,
      );

      // extra display if needed :
      const upcomingFlightSummaries = upcomingFlights.map((b) => ({
        bookingReference: b.bookingReference,
        departureTime: b.departureTime.toISOString(),
      }));

      // Accepted visa applications
      const acceptedVisaCount = await this.visaRepository.count({
        where: {
          email: user.email,
          status: VisaStatus.APPROVED,
        },
      });

      //Rejected visa applications
      const rejectedVisaCount = await this.visaRepository.count({
        where: {
          email: user.email,
          status: VisaStatus.REJECTED,
        },
      });

      const bookedHotelsCount = await this.hotelRepository.count({
        where: {
          userId: user.id,
          status: BookingStatus.BOOKED,
        },
      });

      return {
        visaCount: visaCount || 0,
        acceptedVisaCount: acceptedVisaCount,
        rejectedVisaCount: rejectedVisaCount,
        savedCountriesCount: userExist.savedCountries?.length || 0,
        flightsCount: totalFlights,
        upComingVisaCount: visaCount,
        lastSearchedCountry: userExist.lastSearchedCountry,
        travelInterests: userExist.travelInterests,
        bookedHotelsCount: bookedHotelsCount,
        upcomingFlightsCount: upcomingFlights.length,
        upcomingFlights: upcomingFlightSummaries,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
  async getUserNotificationsPreferences(user: User) {
    try {
      const userExist = await this.userRepository.findOne({
        where: { id: user.id },
      });
      if (!userExist) {
        throw new Error('User not found');
      }
      return {
        emailNotificationsEnabled: userExist.emailNotificationsEnabled,
        travelAlertsEnabled: userExist.travelAlertsEnabled,
        visaStatusUpdatesEnabled: userExist.visaStatusUpdatesEnabled,
        travelTipsRecommendationsEnabled:
          userExist.travelTipsRecommendationsEnabled,
        promotionalOffersEnabled: userExist.promotionalOffersEnabled,
        newsletterEnabled: userExist.newsletterEnabled,
      };
    } catch (error) {
      handleErrorCatch(error);
    }
  }
  async updateUserNotificationsPreferences(
    updatePreferencesDto: UpdateNotificationPreferencesDto,
    user: User,
  ): Promise<User> {
    const userExist = await this.userRepository.findOne({
      where: { id: user.id },
    });

    if (!userExist) {
      throw new NotFoundException('User not found');
    }

    const fieldsToUpdate: Partial<User> = Object.entries(updatePreferencesDto)
      .filter(([, value]) => value !== undefined)
      .reduce((acc, [key, value]) => {
        (acc as any)[key] = value;
        return acc;
      }, {} as Partial<User>);

    if (Object.keys(fieldsToUpdate).length === 0) {
      return userExist;
    }
    Object.assign(userExist, fieldsToUpdate);
    const updatedUser = await this.userRepository.save(userExist);

    return updatedUser;
  }
  async getUserSavedToolkits(user: User) {
    try {
      const userExist = await this.userRepository.findOne({
        where: { id: user.id },
        relations: ['savedToolkit'],
      });
      if (!userExist) {
        throw new Error('User not found');
      }
      return userExist.savedToolkit;
    } catch (error) {
      handleErrorCatch(error);
    }
  }
  async getUserSavedLocalTips(user: User) {
    try {
      const userExist = await this.userRepository.findOne({
        where: { id: user.id },
      });
      if (!userExist) {
        throw new Error('User not found');
      }
      return userExist.savedLocalTips;
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  /** Create a toolkit for the logged-in user */
  async createToolkit(user: User, dto: UserToolkitDto): Promise<any> {
    try {
      const ent = this.tkRepo.create({ ...dto, userId: user.id });
      const saved = await this.tkRepo.save(ent);
      const { id, title, type, description, downloadUrl } = saved;
      return { id, title, type, description, downloadUrl };
    } catch (err) {
      return handleErrorCatch(err);
    }
  }

  /** List all the user’s toolkits */
  async listToolkits(user: User): Promise<any> {
    try {
      const all = await this.tkRepo.findAll({ where: { userId: user.id } });
      return all.map((k) => ({
        id: k.id,
        title: k.title,
        type: k.type,
        description: k.description,
        downloadUrl: k.downloadUrl,
      }));
    } catch (err) {
      return handleErrorCatch(err);
    }
  }

  /** Fetch one toolkit by its ID */
  async getToolkit(user: User, id: string): Promise<any> {
    try {
      const k = await this.tkRepo.findOne({ where: { userId: user.id, id } });
      if (!k) throw new NotFoundException('Toolkit not found');
      const { title, type, description, downloadUrl } = k;
      return { id: k.id, title, type, description, downloadUrl };
    } catch (err) {
      return handleErrorCatch(err);
    }
  }

  /** Return the raw downloadUrl (for redirect) */
  async getDownloadUrl(user: User, id: string): Promise<string | null> {
    try {
      const k = await this.tkRepo.findOne({ where: { userId: user.id, id } });
      if (!k) throw new NotFoundException('Toolkit not found');
      return k.downloadUrl || null;
    } catch (err) {
      return handleErrorCatch(err);
    }
  }

  /** Update a toolkit */
  async updateToolkit(
    user: User,
    id: string,
    dto: UserToolkitDto,
  ): Promise<any> {
    try {
      const k = await this.tkRepo.findOne({ where: { userId: user.id, id } });
      if (!k) throw new NotFoundException('Toolkit not found');
      Object.assign(k, dto);
      const saved = await this.tkRepo.save(k);
      const { title, type, description, downloadUrl } = saved;
      return { id: saved.id, title, type, description, downloadUrl };
    } catch (err) {
      return handleErrorCatch(err);
    }
  }

  /** Delete a toolkit */
  async deleteToolkit(user: User, id: string): Promise<void> {
    try {
      const { status } = await this.tkRepo.delete({ userId: user.id, id });
      if (!status) {
        throw new NotFoundException('Toolkit not found');
      }
    } catch (err) {
      return handleErrorCatch(err);
    }
  }
}
