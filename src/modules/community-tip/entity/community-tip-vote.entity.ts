import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, Unique } from 'typeorm';
import { User } from 'src/modules/auth/entity/user.entity';
import { CommunityTips } from './community-tips.entity';

@Entity('community_tip_votes')
@Unique(['user', 'tip']) // Ensures a user can only vote once per tip
export class CommunityTipVote {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @ManyToOne(() => CommunityTips, (tip) => tip.id, { onDelete: 'CASCADE' })
  tip: CommunityTips;

  @Column({ type: 'enum', enum: ['upvote', 'downvote'] })
  voteType: 'upvote' | 'downvote';
}
