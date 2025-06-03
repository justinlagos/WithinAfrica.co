import { Injectable, NotFoundException, ForbiddenException} from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { CommunityTips } from '../entity/community-tips.entity';
import { CommunityTipVote } from '../entity/community-tip-vote.entity';
import { User } from 'src/modules/auth/entity/user.entity';

@Injectable()
export class CommunityTipsRepository extends BaseRepository<CommunityTips> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(CommunityTips));
  }

  async findById(id: string): Promise<CommunityTips | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<CommunityTips> });
  }

  async findByCountry(country: string): Promise<CommunityTips[]> {
    return this.findAll({
      where: { country },
      order: { createdAt: 'DESC' },
    });
  }

  async findOneAndUpdateById(
    id: string,
    entity: Partial<CommunityTips>,
  ): Promise<CommunityTips> {
    return this.findOneAndUpdate(
      { id } as FindOptionsWhere<CommunityTips>,
      entity,
    );
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<CommunityTips>);
  }

  async vote(id: string, voteType: 'upvote' | 'downvote'): Promise<CommunityTips> {
    const tip = await this.findById(id);
    if (!tip) throw new Error('Tip not found');

    if (voteType === 'upvote') tip.upvotes += 1;
    else tip.downvotes += 1;

    return await this.save(tip);
  }
  async recordVote(
    tipId: string,
    user: User,
    voteType: 'upvote' | 'downvote',
  ): Promise<CommunityTips> {
    const tip = await this.findById(tipId);
    if (!tip) throw new NotFoundException('Tip not found');
  
    const voteRepo = this.entityManager.getRepository(CommunityTipVote);
    const existing = await voteRepo.findOne({
      where: {
        tip: { id: tipId },
        user: { id: user.id },
      },
    });
  
    if (existing) {
      if (existing.voteType === voteType) {
        // Same vote again, do nothing or throw if needed
        throw new ForbiddenException('You have already voted');
      }
  
      // Reverse the previous vote
      if (existing.voteType === 'upvote') tip.upvotes -= 1;
      else tip.downvotes -= 1;
  
      // Update voteType
      existing.voteType = voteType;
      await voteRepo.save(existing);
    } else {
      // First-time vote
      const vote = voteRepo.create({ tip, user, voteType });
      await voteRepo.save(vote);
    }
  
    // Apply the new vote
    if (voteType === 'upvote') tip.upvotes += 1;
    else tip.downvotes += 1;
  
    return this.save(tip);
  }
  
}
