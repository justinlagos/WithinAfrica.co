import {
    Column,
    Entity,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';
  
  @Entity({ name: 'hotels' })
  export class Hotel {
    @PrimaryGeneratedColumn('uuid')
    id: string;
  
    @Column({ unique: true })
    hotelId: string;
  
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
  
    @Column({ nullable: true })
    userId: string;
  
    @Column({ default: 'BOOKED' })
    status: 'BOOKED' | 'CANCELLED';
  
    @CreateDateColumn()
    createdAt: Date;
  
    @UpdateDateColumn()
    updatedAt: Date;
  }
  