import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { User } from 'src/modules/auth/entity/user.entity';
import { CountryTip } from './toolkit.entity';

@Entity('saved_tips')
export class SavedTip extends BaseEntity {
  @ManyToOne(() => User, (user) => user.savedTips, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => CountryTip, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tipId' })
  tip: CountryTip;

  @Column()
  tipId: string;
}
