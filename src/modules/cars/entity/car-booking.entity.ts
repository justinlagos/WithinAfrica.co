import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity({ name: 'car_booking' })
export class CarBooking extends BaseEntity {
  @Column()
  userId: string;

  @Column()
  offerId: string;

  @Column()
  orderId: string;

  @Column({ nullable: true })
  confirmNbr: string;

  @Column()
  provider: string;

  @Column()
  startLocationCode: string;

  @Column()
  endGeoCode: string;

  @Column()
  transferType: string;

  @Column()
  startDateTime: string;

  @Column()
  passengers: number;

  @Column({ nullable: true })
  status: string; // BOOKED | CANCELLED

  @Column({ nullable: true })
  cancellationReason: string;

  @Column({ nullable: true })
  cancelledAt: Date;
}
