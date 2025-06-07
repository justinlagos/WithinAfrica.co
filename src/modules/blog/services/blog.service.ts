import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  generateExcerpt,
  handleErrorCatch,
} from 'src/libs/common/helpers/util';
import { BlogRepository } from '../repository/blog.repository';
import { CreateBlogDto } from '../dto/create-blog.dto';
import { Blog } from '../entity/blog.entity';
import { UpdateBlogDto } from '../dto/update-blog.dto';
import { BlogFilterDto } from '../dto/blog-filter.dto';
import { IsNull, Not } from 'typeorm';
import slugify from 'slugify';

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
      const slug = slugify(createBlogDto.topic, { lower: true, strict: true });
      const excerpt = generateExcerpt(createBlogDto.content, 25);

      const blog = this.blogRepository.create({
        ...createBlogDto,
        slug,
        excerpt,
      });
      return await this.blogRepository.save(blog);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findAllWithFilters(
    filters: BlogFilterDto,
  ): Promise<{ data: Blog[]; count: number }> {
    try {
      const { category, feature, search, limit = 10, offset = 0 } = filters;

      //QueryBuilder on Blog
      const qb = this.blogRepository.createQueryBuilder('blog');

      // If category is provided, filter by exact match
      if (category) {
        qb.andWhere('blog.category = :category', { category });
      }

      //  Count total
      const count = await qb.getCount();

      //  If feature is provided, filter by exact boolean
      if (feature !== undefined) {
        qb.andWhere('blog.feature = :feature', { feature });
      }

      //  If search is provided, partial match
      if (search) {
        qb.andWhere(
          '(LOWER(blog.topic) LIKE LOWER(:search) OR LOWER(blog.content) LIKE LOWER(:search))',
          { search: `%${search}%` },
        );
      }

      //  Order by date descending
      qb.orderBy('blog.date', 'DESC');

      //  Apply limit/offset for pagination
      qb.skip(offset).take(limit);

      //  Fetch actual data
      const data: Blog[] = await qb.getMany();

      return { data, count };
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

  async getBlogCategories(): Promise<string[]> {
    try {
      // TODO: use query builder
      const blogs = await this.blogRepository.findAll({
        where: { category: Not(IsNull()) },
      });

      const categorySet = new Set(blogs.map((blog) => blog.category));
      const categories = [...Array.from(categorySet)];

      return categories;
    } catch (err) {
      handleErrorCatch(err);
    }
  }
}
