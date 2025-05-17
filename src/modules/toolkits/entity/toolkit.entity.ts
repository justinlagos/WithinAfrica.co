import { ToolkitCategory } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

export interface ToolkitItem {
  title: string;
  content: string | string[];
  order: number;
  type?: 'text' | 'list' | 'contact' | 'recommendation';
  icon?: string;
}

export interface ToolkitSection {
  category: ToolkitCategory;
  title: string;
  description?: string;
  icon?: string;
  items: ToolkitItem[];
  order: number;
}

@Entity('country_toolkits')
export class CountryToolkit extends BaseEntity {
  @Column('json')
  sections: ToolkitSection[];

  @Column()
  country: string;

  @Column({ nullable: true })
  countryCode: string;

  @Column({ nullable: true })
  countryFlag: string;

  @Column({ nullable: true })
  currencyCode: string;

  @Column({ nullable: true })
  currencyName: string;

  @Column('simple-array', { nullable: true })
  languagesSpoken: string[];

  @Column()
  lastRefreshed: Date;

  @Column()
  expiresAt: Date;

  @Column({ default: true })
  isActive: boolean;
}
