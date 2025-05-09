// entity/toolkit.entity.ts
import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, } from 'typeorm';
import { ToolkitCategory } from 'src/libs/common';

@Entity('toolkit_entries')
export class ToolkitEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ToolkitCategory })
  category: ToolkitCategory;

  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column({ nullable: true })
  countryCode?: string;

  @Column({ default: false })
  isGlobal: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

}
