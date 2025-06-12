import { Column, Entity, PrimaryGeneratedColumn, Index, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('embassy_info')
@Index(['passportCountry', 'destinationCountry'], { unique: true })
export class EmbassyInfo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  passportCountry: string;

  @Column()
  destinationCountry: string;

  @Column()
  embassy: string;

  @Column()
  location: string;

  @Column('jsonb')
  phone: {
    main: string | null;
    emergency: string | null;
  };

  @Column({ nullable: true })
  email: string;

  @Column()
  businessHours: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
