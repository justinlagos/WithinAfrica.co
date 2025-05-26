import {
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { BlogRepository } from '../repository/blog.repository';
import { CreateBlogDto } from '../dto/create-blog.dto';
import { Blog } from '../entity/blog.entity';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { UpdateBlogDto } from '../dto/update-blog.dto';



@Injectable()
export class BlogService {
  private logger: Logger;
  constructor() {
    this.logger = new Logger();
  }

@Inject()
  private readonly blogRepository: BlogRepository;


async createBlog(createBlogDto: CreateBlogDto): Promise<Blog> {
    try {
      const blog = this.blogRepository.create(createBlogDto);
      return await this.blogRepository.save(blog);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

   async findAllBlogsPaginated(
    query: PaginatedQuery,
  ): Promise<{
    data: Blog[];
    pagination: { total: number; page: number; size: number };
  }> {
    try {
      const { data, pagination } = await this.blogRepository.findPaginated(
        query,
        { order: { date: 'DESC' } },
      );
      return { data, pagination };
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findBlogById(id: string): Promise<Blog> {
    try {
      const blog = await this.blogRepository.findOne({ where: { id } });
      if (!blog) {
        throw new NotFoundException(`Blog with id ${id} not found`);
      }
      return blog;
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async updateBlog(id: string, updateBlogDto: UpdateBlogDto): Promise<Blog> {
    try {
      await this.blogRepository.findOneAndUpdate({ id }, updateBlogDto);
      return await this.findBlogById(id);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async removeBlog(id: string): Promise<void> {
    try {
      const { status } = await this.blogRepository.delete({ id });
      if (!status) {
        throw new NotFoundException(`Blog with id ${id} not found`);
      }
    } catch (err) {
      handleErrorCatch(err);
    }
  }

}