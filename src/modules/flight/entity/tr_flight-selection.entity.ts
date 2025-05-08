import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { FlightSearch } from './tr_flight-search.entity';
import { BaseEntity } from 'src/libs/core/base/baseEntity';

@Entity()
export class FlightSelection extends BaseEntity{

  @Column()
  selectedOfferId: string;

  @ManyToOne(() => FlightSearch, { eager: true })
  search: FlightSearch;

  @CreateDateColumn()
  createdAt: Date;
}
