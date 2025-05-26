import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';
import { ToolkitSection } from '../types/ToolKitSection';

@Entity('country_toolkits')
export class CountryToolkit extends BaseEntity {
  @Column('json')
  sections: ToolkitSection[];

  @Column()
  country: string;

  @Column({ nullable: true })
  countryCode: string;

  @Column()
  lastRefreshed: Date;

  @Column()
  expiresAt: Date;

  @Column({ default: true })
  isActive: boolean;
}
