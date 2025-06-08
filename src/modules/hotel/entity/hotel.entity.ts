import { BookingStatus } from 'src/libs/common';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
@Entity({ name: 'hotels' })
export class Hotel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  hotelId: string;

  @Column({ unique: true, nullable: true })
  offerId: string;

  @Column()
  name: string;

  @Column()
  city: string;

  @Column('boolean', { default: false })
  isWishlisted: boolean;

  @Column()
  country: string;

  @Column('decimal', { precision: 10, scale: 6 })
  latitude: number;

  @Column('decimal', { precision: 10, scale: 6 })
  longitude: number;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  currency: string;

  @Column('float', { default: 0 })
  rating: number;

  @Column('simple-array', { nullable: true })
  amenities: string[];

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  image?: string;

  @Column({ nullable: false })
  userId: string;

  @Column({ type: 'date', nullable: true })
  checkInDate: string;

  @Column({ type: 'date', nullable: true })
  checkOutDate: string;

  @Column({ type: 'int', nullable: true })
  numberOfGuests: number;

  @Column({ nullable: true })
  roomType: string;

  @Column({ nullable: true })
  bookingReference: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.BOOKED })
  status: BookingStatus;

  @UpdateDateColumn()
  updatedAt: Date;
}
