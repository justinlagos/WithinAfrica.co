import { ToolkitCategory } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { User } from 'src/modules/auth/entity/user.entity';
export interface ToolkitItem {
  title: string;
  content: string | string[];
  order: number;
  type?: 'text' | 'list' | 'contact' | 'recommendation';
  icon?: string;
}

export interface ToolkitSection {
  category: ToolkitCategory;
  title: string;
  description?: string;
  icon?: string;
  items: ToolkitItem[];
  order: number;
}

@Entity('country_toolkits')
export class CountryToolkit extends BaseEntity {
  @Column('json')
  sections: ToolkitSection[];

  @Column()
  country: string;

  @Column({ nullable: true })
  countryCode: string;

  @Column()
  lastRefreshed: Date;

  @Column()
  expiresAt: Date;

  @Column({ default: true })
  isActive: boolean;
}
@Entity('country_tips')
export class CountryTip extends BaseEntity {
  @Column()
  country: string;

  @Column({ nullable: true })
  countryCode: string;

  @Column()
  content: string;

  @Column({ default: false })
  isPrivate: boolean;

  @ManyToOne(() => User, (user) => user.tips, { eager: true })
  author: User;

  @Column({ default: 0 })
  upvotes: number;

  @Column({ default: 0 })
  downvotes: number;
}