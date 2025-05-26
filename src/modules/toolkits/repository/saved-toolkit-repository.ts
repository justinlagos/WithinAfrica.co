import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { UserSavedToolkit } from '../entity/saved-toolkits.entity';

export class SavedToolKitRepository extends BaseRepository<UserSavedToolkit> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(UserSavedToolkit));
  }
}
