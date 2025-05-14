import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity()
export class FlightSearch extends BaseEntity {
  @Column()
  from: string;

  @Column()
  to: string;

  @Column()
  departureDate: string;

  @Column({ nullable: true })
  returnDate?: string;

  @Column({ nullable: true })
  passengers: number;

  @Column({ default: 'economy' })
  travelClass: string;

  @Column({ nullable: true })
  userId: string;
}
