import { RentalType } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { VehicleEntity } from './vehicle.entity';
import { LocationEntity } from './location.entity';

@Entity('rental')
export class RentalEntity extends BaseEntity {
  @Column({
    type: 'enum',
    enum: RentalType,
    default: RentalType.STANDARD,
  })
  type: RentalType;

  @ManyToOne(() => LocationEntity)
  pickupLocation: LocationEntity;

  @ManyToOne(() => LocationEntity)
  dropoffLocation: LocationEntity;

  @Column('timestamp')
  pickupDate: Date;

  @Column('varchar')
  pickupTime: string;

  @Column('timestamp')
  dropoffDate: Date;

  @Column('varchar')
  dropoffTime: string;

  @Column('boolean', { default: false })
  includeDriver: boolean;

  @ManyToOne(() => VehicleEntity, { onDelete: 'CASCADE' })
  vehicle: VehicleEntity;
}
