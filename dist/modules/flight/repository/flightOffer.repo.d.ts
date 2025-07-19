import { EntityManager } from 'typeorm';
import { FlightOfferEntity, RawOfferInsert } from '../entity/flightOffer.entity';
import { BaseRepository } from 'src/libs/core/base/base.repository';
export declare class FlightOfferRepository extends BaseRepository<FlightOfferEntity> {
    private readonly em;
    constructor(em: EntityManager);
    findBySearchSessionId(searchSessionId: string): Promise<FlightOfferEntity[]>;
    findByOfferId(offerId: string): Promise<FlightOfferEntity | null>;
    saveMany(offers: RawOfferInsert[]): Promise<FlightOfferEntity[]>;
    findBySessionAndOfferId(searchSessionId: string, offerId: string): Promise<FlightOfferEntity | null>;
}
