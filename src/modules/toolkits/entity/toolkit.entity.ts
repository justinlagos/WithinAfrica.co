import { ToolkitCategory } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('toolkit_entries')
export class ToolkitEntry extends BaseEntity {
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
}
