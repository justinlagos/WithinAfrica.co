import { TransmissionType, VehicleCategory } from 'src/libs/common';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('vehicle')
export class VehicleEntity extends BaseEntity {
  @Column({
    type: 'enum',
    enum: VehicleCategory,
  })
  category: VehicleCategory;

  @Column('varchar')
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  pricePerDay: number;

  @Column('int')
  seats: number;

  @Column('int')
  bags: number;

  @Column({
    type: 'enum',
    enum: TransmissionType,
  })
  transmission: TransmissionType;

  @Column('boolean', { default: true })
  airConditioning: boolean;

  @Column('varchar')
  imageUrl: string;

  @Column('varchar')
  countryCode: string;
}
