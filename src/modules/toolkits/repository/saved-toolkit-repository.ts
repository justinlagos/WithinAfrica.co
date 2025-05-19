import { InjectEntityManager } from '@nestjs/typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { SavedToolkit } from '../entity/saved-toolkits.entity';

export class SavedToolKitRepository extends BaseRepository<SavedToolkit> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(SavedToolkit));
  }
}
