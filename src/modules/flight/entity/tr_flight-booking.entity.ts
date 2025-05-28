import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { FlightSearch } from './tr_flight-search.entity';
import { PassengerDto } from '../dto/passenger.dto';
import { TravelAddOnsDto } from '../dto/travel-addOns.dto';
import { SeatSelectionDto } from '../dto/seat-selection.dto';
import { ExtraOptionsDto } from '../dto/extra-options.dto';

@Entity()
export class FlightBooking extends BaseEntity {
  @ManyToOne(() => FlightSearch)
  search: FlightSearch;

  @Column()
  bookingReference: string;

  @Column({ nullable: true })
  userId: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  sessionId: string;

  @Column({ nullable: true })
  offerId: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ type: 'jsonb' , nullable: true })
  passengerDetails: PassengerDto[];

  @Column({ type: 'jsonb', nullable: true })
  travelAddOns: TravelAddOnsDto;

  @Column({ type: 'jsonb' , nullable: true})
  seatSelection: SeatSelectionDto;

  @Column({ type: 'jsonb' , nullable: true})
  extraOptions: ExtraOptionsDto;

  @Column({ type: 'jsonb', nullable: true })
  flightDetails: any;

  @Column({ type: 'timestamptz', nullable: true })
  departureTime: Date;

  @Column({ type: 'timestamptz', nullable: true })
  arrivalTime: Date;

  @Column({ nullable: true })
  flightOrderId?: string;
}
