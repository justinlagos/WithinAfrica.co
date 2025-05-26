import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { User } from 'src/modules/auth/entity/user.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CommunityTips } from './community-tips.entity';

@Entity('user_saved_community_tips')
export class UserSavedCommunityTip extends BaseEntity {
  @ManyToOne(() => User, (user) => user.savedTips, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => CommunityTips, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tipId' })
  tip: CommunityTips;

  @Column()
  tipId: string;
}
