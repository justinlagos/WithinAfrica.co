import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { User } from 'src/modules/auth/entity/user.entity';
import { Column, Entity, ManyToOne } from 'typeorm';

@Entity('community_tips')
export class CommunityTips extends BaseEntity {
  @Column()
  country: string;

  @Column({ nullable: true })
  countryCode: string;

  @Column()
  content: string;

  @Column()
  title: string;

  @Column()
  category: string;

  @Column('simple-array', { nullable: true })
  tags: string[]; // optional tags for categorization

  @Column({ default: false })
  isPrivate: boolean;

  @ManyToOne(() => User, (user) => user.tips, { eager: true })
  author: User;

  @Column({ default: 0 })
  upvotes: number;

  @Column({ default: 0 })
  downvotes: number;
}
