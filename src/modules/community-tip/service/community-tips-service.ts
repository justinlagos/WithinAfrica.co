import {
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { User } from 'src/modules/auth/entity/user.entity';
import { ILike } from 'typeorm';
import { CreateCommunityTipDto } from '../dto/create-community-tips-dto';
import { CommunityTips } from '../entity/community-tips.entity';
import { CommunityTipsRepository } from '../repository/community-tips-repository';

@Injectable()
export class CommunityTipService {
  private logger: Logger;

  constructor(private readonly tipRepository: CommunityTipsRepository) {
    this.logger = new Logger(CommunityTipService.name);
  }

  async create(entity: CommunityTips): Promise<CommunityTips> {
    try {
      const tip = this.tipRepository.create(entity);
      return await this.tipRepository.save(tip);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findAll(): Promise<CommunityTips[]> {
    try {
      return await this.tipRepository.findAll();
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async update(
    id: string,
    entity: Partial<CommunityTips>,
  ): Promise<CommunityTips> {
    try {
      await this.tipRepository.findOneAndUpdate({ id }, entity);
      return await this.findById(id.toString());
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.tipRepository.delete({ id });
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async findById(id: string): Promise<CommunityTips | null> {
    try {
      return await this.tipRepository.findById(id);
    } catch (error) {
      handleErrorCatch(error);
      return null;
    }
  }

  async shareTip(
    dto: CreateCommunityTipDto,
    user: User,
  ): Promise<CommunityTips> {
    try {
      const tip = this.tipRepository.create({
        ...dto,
        author: user,
        upvotes: 0,
        downvotes: 0,
      });
      return await this.create(tip);
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getAllTips(country?: string): Promise<CommunityTips[]> {
    try {
      if (country) {
        return await this.tipRepository.findAll({
          where: { country: ILike(country) },
          order: { createdAt: 'DESC' },
        });
      }

      return await this.tipRepository.findAll({
        order: { createdAt: 'DESC' },
      });
    } catch (error) {
      handleErrorCatch(error);
      return [];
    }
  }
  async vote(
    id: string,
    voteType: 'upvote' | 'downvote',
    user: User,
  ): Promise<CommunityTips> {
    return this.tipRepository.recordVote(id, user, voteType);
  }

  async deleteTipByUser(tipId: string, user: User): Promise<void> {
    const tip = await this.tipRepository.findById(tipId);

    if (!tip) throw new NotFoundException('Tip not found');

    if (tip.author?.id !== user.id) {
      throw new ForbiddenException('You are not allowed to delete this tip');
    }

    await this.tipRepository.deleteById(tipId);
  }
}
