import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
  } from 'typeorm';

@Entity({ name: 'users' })
export class HotelUser {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  firstName: string; // ✅ Add this

  @Column()
  lastName: string; // ✅ Add this

  // ... any other fields
}
