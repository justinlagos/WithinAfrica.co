import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('local_tips')
export class LocalTips extends BaseEntity {
  @Column({ unique: true })
  countryCode: string;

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
}
