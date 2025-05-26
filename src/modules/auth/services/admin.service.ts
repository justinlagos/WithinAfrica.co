import { Inject, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { UserRepository } from '../repository/user.repository';
import { VisaRepository } from 'src/modules/visa/repository/visa.repository';
import { RentalRepository } from 'src/modules/cars/repository/rental.repository';
import { CreateBlogDto } from '../dto/create-blog.dto';
import { BlogRepository } from '../repository/blog.repository';
import { Blog } from '../entity/blog.entity';
import { UpdateBlogDto } from '../dto/update-blog.dto';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { PaginatedQuery } from 'src/libs/types/global-types';

@Injectable()
export class AdminService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(AdminService.name);
  }

  @Inject()
  private userRepository: UserRepository;

  @Inject()
  private readonly blogRepository: BlogRepository;

  @Inject()
  private visaRepository: VisaRepository;

  @Inject()
  private rentalRepository: RentalRepository;

  async getAuthenticatedUser(user: any): Promise<any> {
    this.logger.log('Fetching authenticated user');

    const { password, ...userWithoutPassword } = user;
    this.logger.log('Authenticated user fetched successfully');
    return userWithoutPassword;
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
    const totalRentalVehicle = await this.rentalRepository.count();

    try {
      return {
        totalUsers,
        activeUsers,
        inactiveUsers: totalUsers - activeUsers,
        totalVisaApplications,
        totalRentalVehicle,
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
    // BLOG
 async createBlog(createBlogDto: CreateBlogDto): Promise<Blog> {
    try {
      const blog = this.blogRepository.create(createBlogDto);
      return await this.blogRepository.save(blog);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

   async findAllBlogsPaginated(
    query: PaginatedQuery,
  ): Promise<{
    data: Blog[];
    pagination: { total: number; page: number; size: number };
  }> {
    try {
      const { data, pagination } = await this.blogRepository.findPaginated(
        query,
        { order: { date: 'DESC' } },
      );
      return { data, pagination };
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findBlogById(id: string): Promise<Blog> {
    try {
      const blog = await this.blogRepository.findOne({ where: { id } });
      if (!blog) {
        throw new NotFoundException(`Blog with id ${id} not found`);
      }
      return blog;
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async updateBlog(id: string, updateBlogDto: UpdateBlogDto): Promise<Blog> {
    try {
      await this.blogRepository.findOneAndUpdate({ id }, updateBlogDto);
      return await this.findBlogById(id);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async removeBlog(id: string): Promise<void> {
    try {
      const { status } = await this.blogRepository.delete({ id });
      if (!status) {
        throw new NotFoundException(`Blog with id ${id} not found`);
      }
    } catch (err) {
      handleErrorCatch(err);
    }
  }
}
