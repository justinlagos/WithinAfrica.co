import { BaseRepository } from 'src/libs/core/base/base.repository';
import { EntityManager } from 'typeorm';
import { Blog } from '../entity/blog.entity';
export declare class BlogRepository extends BaseRepository<Blog> {
    private readonly em;
    constructor(em: EntityManager);
}
