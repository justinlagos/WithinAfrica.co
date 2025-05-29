// src/modules/auth/entity/user-toolkit.entity.ts
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';


export enum ToolkitType {
  CHECKLIST      = 'Check List',
  TRAVEL_GUIDE   = 'Travel Guide',
  MAPS           = 'Maps',
  LOCAL_TIPS     = 'Local Tips',
  LANGUAGE_GUIDE = 'Language Guide',
}

@Entity('user_toolkits')
export class UserToolkit extends BaseEntity {
  @Column()
  title: string;

  @Column({ type: 'enum', enum: ToolkitType })
  type: ToolkitType;

  @Column()
  description: string;

  @Column({ nullable: true })
  downloadUrl?: string;

  @ManyToOne(() => User, (user) => user.toolkits, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: string;
}
