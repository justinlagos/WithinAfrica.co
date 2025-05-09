import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { FlightSearch } from './tr_flight-search.entity';

@Entity()
export class FlightBooking extends BaseEntity{

  @ManyToOne(() => FlightSearch)
  search: FlightSearch;

  @Column()
  bookingReference: string;

  @Column()
  flightId: string;

  @Column({ nullable: true })
  userId: string;

  @Column()
  fullName: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column('jsonb')
  flightDetails: any;

}
