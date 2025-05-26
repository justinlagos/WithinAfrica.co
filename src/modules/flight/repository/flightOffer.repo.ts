import { DeepPartial } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';

import { FlightOfferEntity, RawOfferInsert } from '../entity/flightOffer.entity';
import { BaseRepository } from 'src/libs/core/base/base.repository';


export class FlightOfferRepository extends BaseRepository<FlightOfferEntity> {
    constructor(@InjectEntityManager() private readonly em: EntityManager) {
        super(em.getRepository(FlightOfferEntity));
      }
   async findBySearchSessionId(searchSessionId: string): Promise<FlightOfferEntity[]> {
    return this.findAll({ where: { searchSessionId } });
  }

  async findByOfferId(offerId: string): Promise<FlightOfferEntity | null> {
    return this.findOne({ where: { offerId } });
  }

  async saveMany(offers: RawOfferInsert[]): Promise<FlightOfferEntity[]> {
    const saved: FlightOfferEntity[] = [];
    for (const p of offers) {
      saved.push(await this.save(p));
    }
    return saved;
  }

  async findBySessionAndOfferId(searchSessionId: string, offerId: string): Promise<FlightOfferEntity | null> {
  return this.findOne({ where: { searchSessionId, offerId } });
}

}