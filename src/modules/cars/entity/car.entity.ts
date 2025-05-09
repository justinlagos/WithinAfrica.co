import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity({ name: 'car' })
export class Car extends BaseEntity {
  @Column({ nullable: true })
  userId: string;

  @Column()
  model: string;

  @Column()
  brand: string;

  @Column()
  category: string; // e.g., SUV, sedan, hatchback

  @Column({ nullable: true })
  plateNumber: string;

  @Column()
  pickupLocation: string;

  @Column()
  dropoffLocation: string;

  @Column()
  pickupDateTime: Date;

  @Column()
  dropoffDateTime: Date;

  @Column({ default: false })
  includeDriver: boolean;

  @Column({ nullable: true })
  provider: string;

  @Column({ nullable: true })
  bookingReference: string;

  @Column({ nullable: true })
  status: string; // 'booked', 'cancelled', etc.

  @Column({ nullable: true })
  offerId: string;

  @Column({ nullable: true })
  orderId: string;

  @Column({ nullable: true })
  confirmNbr: string;

  @Column({ nullable: true })
  cancellationStatus: string;

  @Column({ type: 'timestamp', nullable: true })
  cancelledAt: Date;
}
