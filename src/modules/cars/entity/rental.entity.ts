// import { RentalType } from 'src/libs/common';
// import { BaseEntity } from 'src/libs/core/base/baseEntity';
// import { Column, Entity, ManyToOne } from 'typeorm';
// import { LocationEntity } from './location.entity';

// @Entity('rental')
// export class RentalEntity extends BaseEntity {
//   @Column({
//     type: 'enum',
//     enum: RentalType,
//     default: RentalType.STANDARD,
//   })
//   type: RentalType;

//   @ManyToOne(() => LocationEntity)
//   pickupLocation: LocationEntity;

//   @ManyToOne(() => LocationEntity)
//   dropoffLocation: LocationEntity;

//   @Column('timestamp')
//   pickupDate: Date;

//   @Column('varchar')
//   pickupTime: string;

//   @Column('timestamp')
//   dropoffDate: Date;

//   @Column('varchar')
//   dropoffTime: string;

//   @Column('boolean', { default: false })
//   includeDriver: boolean;
// }
import { RentalType } from 'src/libs/common/constants/constants';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { LocationEntity } from './location.entity';

@Entity('rental')
export class RentalEntity extends BaseEntity {
  @Column({
    type: 'enum',
    enum: RentalType,
    nullable: true
  })
  type: RentalType;

  // @ManyToOne(() => LocationEntity, { nullable: false })
  // @JoinColumn({ name: 'pickupLocationId' })
  // pickupLocation: LocationEntity;

  // @ManyToOne(() => LocationEntity, { nullable: false })
  // @JoinColumn({ name: 'dropoffLocationId' })
  // dropoffLocation: LocationEntity;

  @Column('timestamp', { nullable: true })
  pickupDate: Date;

  @Column({ unique: true, nullable: true })
  bookingReference: string;

  @Column('varchar', { nullable: true })
  pickupTime: string;

  @Column('timestamp', { nullable: true })
  dropoffDate: Date;

  @Column('varchar', { nullable: true })
  dropoffTime: string;

  @Column('boolean', { default: false, nullable: true })
  includeDriver: boolean;

  // User details - THIS IS THE IMPORTANT ONE
  @Column('varchar', { nullable: true })
  userId: string;

  @Column('varchar')
  email: string;

  @Column('varchar')
  firstName: string;

  @Column('varchar')
  lastName: string;

  @Column('varchar')
  title: string;

  @Column('varchar')
  phoneNumber: string;

  @Column('date')
  dateOfBirth: Date;

  // Car details
  @Column('varchar', { nullable: true })
  rideClass: string; // economy, compact, suv

  @Column('varchar', { nullable: true })
  carName: string;

  @Column('int', { nullable: true })
  totalSeats: number;

  @Column('varchar', { nullable: true })
  carType: string; // Manual, Automatic

  @Column('int', { nullable: true })
  bagsAccommodation: number;

  @Column('boolean', { nullable: true })
  hasAirConditioning: boolean;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  price: number;

  @Column({
    type: 'enum',
    enum: ['SEARCHING', 'SELECTED', 'BOOKED', 'COMPLETED', 'CANCELLED'],
    default: 'SEARCHING',
    nullable: true
  })
  status: string;
}