import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from 'src/libs/core/base/baseEntity';

@Entity('flight_offers')
export class FlightOfferEntity extends BaseEntity {
  @Index()
  @Column({nullable :true})
  searchSessionId: string; 

  @Column({nullable :true})
  offerId: string; 

  @Column({ type: 'jsonb' ,nullable :true})
  rawOffer: any; 

  @Column({ type: 'jsonb', default: {} })
  locations: Record<string, any>;

  @Column({ type: 'jsonb', default: {} })
  carriers: Record<string, string>;
}


export interface RawOfferInsert
  extends Pick<
    FlightOfferEntity,
    | 'searchSessionId'
    | 'offerId'
    | 'rawOffer'
    | 'locations'
    | 'carriers'
  > {}