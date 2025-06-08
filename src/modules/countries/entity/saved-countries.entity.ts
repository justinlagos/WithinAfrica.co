import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { User } from 'src/modules/auth/entity/user.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity('saved_country')
export class SavedCountry extends BaseEntity {
  @Column({ type: 'varchar' })
  countryName: string;

  @Column({ type: 'varchar' })
  countryCode: string;

  @Column({ type: 'varchar', nullable: true })
  region: string;

  @Column({ type: 'varchar', nullable: true })
  flagUrl: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'json', nullable: true })
  metadata: Record<string, any>;

  @Column({ nullable: true })
  savedAt: Date;

  @ManyToOne(() => User, (user) => user.savedCountries, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;
}
