import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { Blog } from '../entity/blog.entity';

export class BlogRepository extends BaseRepository<Blog> {
  constructor(
    @InjectEntityManager() private readonly em: EntityManager
  ) {
    super(em.getRepository(Blog));
  }

}