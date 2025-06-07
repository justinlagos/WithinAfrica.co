// src/modules/auth/repository/user-toolkit.repository.ts
import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { UserToolkit } from '../entity/user-toolkit.entity';

export class UserToolkitRepository extends BaseRepository<UserToolkit> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(UserToolkit));
  }
}
