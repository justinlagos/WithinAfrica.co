import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('blogs')
export class Blog extends BaseEntity {
  @Column()
  topic: string;

  @Column({ type: 'date' })
  date: string;

  @Column('int')
  readTimeMinutes: number;

  @Column()
  author: string;

  @Column()
  authorDetail: string;

  @Column('text')
  content: string;

  @Column({ nullable: true })
  category: string;

  @Column({ default: false })
  feature: boolean;

  @Column()
  image: string;

  @Column({ nullable: true })
  authorImage: string;

  @Column()
  slug: string;

  @Column()
  excerpt: string;
}
