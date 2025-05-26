import { User } from '../../auth/entity/user.entity';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CountryToolkit } from './toolkit.entity';

@Entity('user_saved_toolkit')
export class UserSavedToolkit extends BaseEntity {
  @Column()
  country: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  savedAt: Date;

  @ManyToOne(() => User, (user) => user.savedToolkit, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: string;

  @ManyToOne(() => CountryToolkit, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'toolkit_id' })
  toolkit: CountryToolkit;

  @Column({ name: 'toolkit_id' })
  toolkitId: string;
}
