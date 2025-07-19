import { EntityManager } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { Otp } from '../entity/otp.entity';
export declare class OtpRepository extends BaseRepository<Otp> {
    private readonly entityManager;
    constructor(entityManager: EntityManager);
}
