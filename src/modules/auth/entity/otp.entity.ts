import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { OtpType } from 'src/libs/common/constants/constants';

@Entity('otp')
export class Otp extends BaseEntity {
  @Column()
  code: string;
  @Column({ type: 'enum', enum: OtpType })
  type: OtpType;

  @Column({ nullable: false })
  expiresAt: Date;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;
}
