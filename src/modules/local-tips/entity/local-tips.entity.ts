// src/modules/local-tips/entity/local-tips.entity.ts
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('local_tips')
export class LocalTips {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  countryCode: string; // e.g. "KE"

  @Column({ type: 'jsonb', nullable: true })
  safety: Record<string, string>;

  @Column({ type: 'jsonb', nullable: true })
  transport: Record<string, string>;

  @Column({ type: 'jsonb', nullable: true })
  communication: Record<string, string>;

  @Column({ type: 'jsonb', nullable: true })
  customs: Record<string, string>;

  @Column({ type: 'jsonb', nullable: true })
  foodNotes: Record<string, string>;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  lastUpdated: Date;
}
