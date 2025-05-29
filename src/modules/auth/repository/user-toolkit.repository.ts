// src/modules/auth/repository/user-toolkit.repository.ts
import { EntityManager, EntityRepository, Repository } from 'typeorm';
import { UserToolkit } from '../entity/user-toolkit.entity';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { InjectEntityManager } from '@nestjs/typeorm';


export class UserToolkitRepository extends BaseRepository<UserToolkit> {constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(UserToolkit));
  }}
