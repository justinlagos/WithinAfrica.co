import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { FlightSearch } from './tr_flight-search.entity';

@Entity()
export class FlightBooking extends BaseEntity {
  @ManyToOne(() => FlightSearch)
  search: FlightSearch;

  @Column()
  bookingReference: string;

  // @Column()
  // flightId: string;

  @Column({ nullable: true })
  userId: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  @Column('jsonb')
  flightDetails: any;
}
