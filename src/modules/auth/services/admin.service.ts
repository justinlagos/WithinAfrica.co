import { Inject, Injectable, Logger } from '@nestjs/common';
import { UserRepository } from '../repository/user.repository';
import { VisaRepository } from 'src/modules/visa/repository/visa.repository';

@Injectable()
export class AdminService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(AdminService.name);
  }

  @Inject()
  private userRepository: UserRepository;

  @Inject()
  private visaRepository: VisaRepository;

  async getAuthenticatedUser(user: any): Promise<any> {
    this.logger.log('Fetching authenticated user');
    return user;
  }
  async updateUser(updateUserDto: any, user: any): Promise<any> {
    this.logger.log('Updating user');
    // Simulate update operation
    return { ...user, ...updateUserDto };
  }
  async fetchStats(): Promise<any> {
    this.logger.log('Fetching stats');

    const totalUsers = await this.userRepository.count();
    this.logger.log(`Total users: ${totalUsers}`);
    const activeUsers = await this.userRepository.count({
      where: { isActive: true },
    });
    this.logger.log(`Active users: ${activeUsers}`);
    const totalVisaApplications = await this.visaRepository.count();

    try {
      return {
        totalUsers,
        activeUsers,
        inactiveUsers: totalUsers - activeUsers,
        totalVisaApplications,
        numberofVisaChecks: 2,
        numberofEVisaApplication: 2,
        numberofHotelChecks: 2,
        numberofRentedCars: 2,
        latestSignup: '2025-04-26T07:54:41.326Z',
        latestVisaCheck: '2025-04-26T07:54:41.326Z',
        latestTravelCheck: '2025-04-26T07:54:41.326Z',
        latestTravelCheckStatus: 'approved',
        latestTravelCheckStatusDate: '2025-04-26T07:54:41.326Z',
      };
    } catch (error) {
      this.logger.error('Error fetching stats', error);
      throw new Error('Error fetching stats');
    }
  }
}
