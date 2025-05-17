import { Exclude } from 'class-transformer';
import { Column, Entity, OneToMany } from 'typeorm';
import { Otp } from './otp.entity';
import { UserRole } from 'src/libs/common/constants/constants';
import { BaseEntity } from 'src/libs/core/base/baseEntity';

@Entity('user')
export class User extends BaseEntity {
  @Column({ unique: true, type: 'varchar' })
  email: string;

  @Column({ type: 'varchar', nullable: true })
  name: string;

  @Exclude()
  @Column({ type: 'varchar', nullable: true })
  password: string;

  @Column({ default: UserRole.USER })
  role: UserRole;

  @Column({ type: 'varchar', nullable: true })
  nationality: string;

  @Column({ type: 'simple-array', nullable: true })
  travelInterests: string[];

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  lastLoginAt: Date;

  @Exclude()
  @Column({ nullable: true })
  oAuthUserId: string;

  @OneToMany(() => Otp, (otp) => otp.user, { cascade: true })
  otps: Otp[];

  @Column({ nullable: true })
  lastSearchedCountry: string | null;
}
