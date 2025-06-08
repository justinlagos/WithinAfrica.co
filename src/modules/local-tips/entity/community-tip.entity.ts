import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class CommunityTip {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  countryCode: string;

  @Column()
  topic: 'SAFETY' | 'FOOD' | 'TRANSPORT' | 'COMMS' | 'CUSTOMS' | 'GENERAL';

  @Column('text')
  content: string;

  @Column()
  submittedBy: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: false })
  isVerified: boolean;
}
