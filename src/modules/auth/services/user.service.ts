import { Inject, Injectable, Logger } from '@nestjs/common';
import { UserRepository } from '../repository/user.repository';
import { User } from '../entity/user.entity';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { UpdateUserDto } from '../dto/update-user-dto';

@Injectable()
export class UserService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(UserService.name);
  }

  @Inject()
  private readonly userRepository: UserRepository;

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
}
