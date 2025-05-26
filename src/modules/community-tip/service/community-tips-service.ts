import { Inject, Injectable, Logger } from '@nestjs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { User } from 'src/modules/auth/entity/user.entity';
import { In } from 'typeorm';
import { ILike, FindOptionsWhere } from 'typeorm';
import { NotFoundException, ForbiddenException } from '@nestjs/common';
import { CommunityTipsRepository } from '../repository/community-tips-repository';
import { UserSavedCommunityTipRepository } from '../repository/user-saved-community-tips-repository';
import { CommunityTips } from '../entity/community-tips.entity';
import { USerSavedCommunityTip } from '../entity/user-saved-community-tips.entity';
import { CreateCommunityTipDto } from '../dto/create-community-tips-dto';
import { CreatePersonalTipDto } from '../dto/create-user-personalized-tips-dto';

@Injectable()
export class CommunityTipService {
  private logger: Logger;

  constructor() {
    this.logger = new Logger(CommunityTipService.name);
  }

  @Inject()
  private readonly tipRepository: CommunityTipsRepository;

  @Inject()
  private readonly savedTipRepo: UserSavedCommunityTipRepository;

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
      return await this.tipRepository.findAll(); // ✅ updated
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
        isPrivate: false,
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
  ): Promise<CommunityTips> {
    try {
      const tip = await this.tipRepository.findById(id);
      if (!tip) throw new Error('Tip not found');

      if (voteType === 'upvote') {
        tip.upvotes += 1;
      } else {
        tip.downvotes += 1;
      }

      await this.update(id, tip);
      return tip;
    } catch (error) {
      handleErrorCatch(error);
    }
  }

  async getPersonalizedTips(user: User): Promise<CommunityTips[]> {
    const savedCountryCodes =
      user.savedCountries?.map((c) => c.countryCode.toUpperCase()) || [];

    const conditions: FindOptionsWhere<CommunityTips>[] = [];

    // 1. Tips created by the user that are private (user-only)
    conditions.push({ author: { id: user.id }, isPrivate: true });

    // 2. Public tips from user's saved countries
    if (savedCountryCodes.length > 0) {
      conditions.push({ countryCode: In(savedCountryCodes), isPrivate: false });
    }

    // 3. Public tips from user's nationality
    if (user.nationality) {
      conditions.push({
        countryCode: ILike(user.nationality),
        isPrivate: false,
      });
    }

    const tips = await this.tipRepository.findAll({
      where: conditions, // acts as OR group
      order: { createdAt: 'DESC' },
      relations: ['author'],
    });

    return tips;
  }
  async deleteTipByUser(tipId: string, user: User): Promise<void> {
    const tip = await this.tipRepository.findById(tipId);

    if (!tip) {
      throw new NotFoundException('Tip not found');
    }

    if (tip.author?.id !== user.id) {
      throw new ForbiddenException('You are not allowed to delete this tip');
    }

    await this.tipRepository.deleteById(tipId);
  }

  async createPersonalTip(
    dto: CreatePersonalTipDto,
    user: User,
  ): Promise<CommunityTips> {
    const tip = this.tipRepository.create({
      ...dto,
      author: user,
      isPrivate: true, // explicitly mark it private
      upvotes: 0,
      downvotes: 0,
    });

    return await this.tipRepository.save(tip);
  }

  async saveTipForUser(
    tipId: string,
    user: User,
  ): Promise<USerSavedCommunityTip> {
    const existing = await this.savedTipRepo.findOne({
      where: { userId: user.id, tipId },
    });

    if (existing) return existing;

    const tip = await this.tipRepository.findById(tipId);
    if (!tip) throw new NotFoundException('Tip not found');

    const saved = this.savedTipRepo.create({
      tip,
      tipId,
      user,
      userId: user.id,
    });
    return await this.savedTipRepo.save(saved);
  }

  async getSavedTips(user: User): Promise<CommunityTips[]> {
    const saved = await this.savedTipRepo.findAll({
      where: { userId: user.id },
      relations: ['tip'],
    });

    return saved.map((s) => s.tip);
  }

  async unsaveTip(tipId: string, user: User): Promise<void> {
    const existing = await this.savedTipRepo.findOne({
      where: { userId: user.id, tipId },
    });

    if (!existing) {
      throw new NotFoundException('Saved tip not found');
    }

    await this.savedTipRepo.delete({ id: existing.id });
  }
}
