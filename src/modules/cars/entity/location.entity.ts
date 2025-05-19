// import { LocationType } from 'src/libs/common';
// import { BaseEntity } from 'src/libs/core/base/baseEntity';
// import { Column, Entity } from 'typeorm';

// @Entity('location')
// export class LocationEntity extends BaseEntity {
//   @Column('varchar')
//   name: string;

//   @Column({
//     type: 'enum',
//     enum: LocationType,
//   })
//   type: LocationType;

//   @Column('varchar')
//   countryCode: string;

//   @Column('boolean', { default: false })
//   isPopular: boolean;

//   @Column('varchar', { nullable: true })
//   airportCode: string;

//   @Column('varchar', { nullable: true })
//   fullName: string;
// }

import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('location')
export class LocationEntity extends BaseEntity {
  @Column('varchar')
  name: string;

  @Column('varchar')
  address: string;

  @Column('varchar')
  city: string;

  @Column('varchar')
  country: string;

  @Column('varchar', { nullable: true })
  state?: string;

  @Column('varchar', { nullable: true })
  zipCode?: string;

  @Column('varchar', { nullable: true })
  airportCode?: string; 

  @Column({
    type: 'enum',
    enum: ['AIRPORT', 'HOTEL', 'CITY_CENTER', 'TRAIN_STATION', 'OTHER'],
    default: 'OTHER'
  })
  type: string;

  @Column('decimal', { precision: 10, scale: 8, nullable: true })
  latitude?: number;

  @Column('decimal', { precision: 11, scale: 8, nullable: true })
  longitude?: number;

  @Column('boolean', { default: true })
  isActive: boolean;

  @Column('text', { nullable: true })
  description?: string;

  @Column('varchar', { nullable: true })
  contactPhone?: string;

  @Column('varchar', { nullable: true })
  contactEmail?: string;
}
