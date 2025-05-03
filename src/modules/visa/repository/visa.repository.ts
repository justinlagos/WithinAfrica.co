import { BaseRepository } from 'src/libs/core/base/base.repository';
import { Visa } from '../entity/visa.entity';
import { EntityManager } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';

export class VisaRepository extends BaseRepository<Visa> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(Visa));
  }

  async findByPassportNumber(passportNumber: string): Promise<Visa | null> {
    return this.findOne({ where: { passportNumber } });
  }

  async findByEmail(email: string): Promise<Visa | null> {
    return this.findOne({ where: { email } });
  }
}
