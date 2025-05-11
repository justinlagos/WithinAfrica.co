// src/modules/local-tips/entity/local-tips.entity.ts
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class LocalTips {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  countryCode: string; // e.g. "NG"

  @Column({ nullable: true })
  safety: string; // e.g. "Generally Safe"

  @Column({ type: 'text', nullable: true })
  transport: string;

  @Column({ type: 'text', nullable: true })
  communication: string;

  @Column({ type: 'text', nullable: true })
  customs: string;

  @Column({ type: 'text', nullable: true })
  foodNotes: string;
}
