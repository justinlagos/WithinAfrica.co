import { LocationType } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('location')
export class LocationEntity extends BaseEntity {
  @Column('varchar')
  name: string;

  @Column({
    type: 'enum',
    enum: LocationType,
  })
  type: LocationType;

  @Column('varchar')
  countryCode: string;

  @Column('boolean', { default: false })
  isPopular: boolean;

  @Column('varchar', { nullable: true })
  airportCode: string;

  @Column('varchar', { nullable: true })
  fullName: string;
}
