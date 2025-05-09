import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { Column, Entity } from 'typeorm';


@Entity({ name: 'flights' })
export class Flights extends BaseEntity {
    @Column()
    fromCity: string;
  
    @Column()
    fromAirport: string;
  
    @Column()
    toCity: string;

    @Column()
    toAirport: string;

    @Column()
    fromCountry : string;

    @Column()
    toCountry : string;
  
    @Column({ type: 'date' })
    departureDate: Date;
  
    @Column({ type: 'date', nullable: true })
    returnDate?: Date;
  
    @Column({ default: false })
    isRoundTrip: boolean;
  
    @Column({ default: false })
    isMultiCity: boolean;
  
    @Column({ default: false })
    directFlightOnly: boolean;
  
    @Column({ default: false })
    flexibleDates: boolean;
  
    @Column({ default: false })
    includeNearbyAirports: boolean;
  
    @Column()
    passengers: number;

    @Column()
    airlineName: string;

    @Column()
    airlineCode: string;

    @Column()
    flightNumber: string;

    @Column('float')
    price: number;
    
    @Column({ type: 'timestamp' })
    departureTime: Date;

    @Column({ type: 'timestamp' })
    arrivalTime: Date;

    @Column()
    stops: number;
    
    @Column({ nullable: true })
    departureSlot: 'morning' | 'afternoon' | 'evening';
}
