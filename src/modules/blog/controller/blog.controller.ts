import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { RolesGuard } from 'src/libs/common/guards/roles.guard';
import { Roles } from 'src/libs/common/decorator/roles.decorator';
import { UserRole } from 'src/libs/common';
import { CreateBlogDto } from '../dto/create-blog.dto';
import { Blog } from '../entity/blog.entity';
import { UpdateBlogDto } from '../dto/update-blog.dto';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { BlogService } from '../services/blog.service';
import { BlogFilterDto } from '../dto/blog-filter.dto';

@Controller({
  path: 'admin',
  version: '1',
})
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Post('blogs')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async createBlog(
    @Body() createBlogDto: CreateBlogDto,
  ): Promise<BaseResponse<Blog>> {
    const blog = await this.blogService.createBlog(createBlogDto);
    return BaseResponse.successResponse(blog, 'Blog created successfully');
  }

  @Get('blogs')
  async findAllBlogs(
    @Query() filters: BlogFilterDto,
  ): Promise<BaseResponse<{ data: Blog[]; count: number }>> {
    const { data, count } = await this.blogService.findAllWithFilters(filters);
    return BaseResponse.successResponse(
      { data, count },
      'Blogs retrieved successfully',
    );
  }

  @Get('blogs/:id')
  async findBlogById(@Param('id') id: string): Promise<BaseResponse<Blog>> {
    const blog = await this.blogService.findBlogById(id);
    return BaseResponse.successResponse(blog, 'Blog retrieved successfully');
  }

  @Put('blogs/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async updateBlog(
    @Param('id') id: string,
    @Body() updateBlogDto: UpdateBlogDto,
  ): Promise<BaseResponse<Blog>> {
    const updated = await this.blogService.updateBlog(id, updateBlogDto);
    return BaseResponse.successResponse(updated, 'Blog updated successfully');
  }

  @Delete('blogs/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async removeBlog(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.blogService.removeBlog(id);
    return BaseResponse.successResponse(null, 'Blog deleted successfully');
  }

  @Get('blog-categories')
  async findAllBlogsCategories(): Promise<BaseResponse<{ data: string[] }>> {
    const categories = await this.blogService.getBlogCategories();
    return BaseResponse.successResponse(
      { data: categories },
      'categories retrived successfully',
    );
  }
}
