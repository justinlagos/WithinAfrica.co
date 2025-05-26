import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/libs/common/decorator/current.user.decorator';
import { AuthGuard } from 'src/libs/common/guards/auth.guard';
import { User } from '../entity/user.entity';
import { AdminService } from '../services/admin.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { UpdateUserDto } from '../dto/update-user-dto';
import { RolesGuard } from 'src/libs/common/guards/roles.guard';
import { Roles } from 'src/libs/common/decorator/roles.decorator';
import { UserRole } from 'src/libs/common';
import { CreateBlogDto } from '../dto/create-blog.dto';
import { Blog } from '../entity/blog.entity';
import { UpdateBlogDto } from '../dto/update-blog.dto';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';

@UseGuards(AuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller({
  path: 'admin',
  version: '1',
})
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('')
  async getAuthenticatedUser(@CurrentUser() user: User) {
    return await this.adminService.getAuthenticatedUser(user);
  }

  @Patch('')
  async updateUser(
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() user: User,
  ): Promise<BaseResponse<Partial<User>>> {
    const data = await this.adminService.updateUser(updateUserDto, user);
    return BaseResponse.successResponse(data, 'User updated successfully');
  }

  @Get('stats')
  async getStats(): Promise<BaseResponse<any>> {
    const stats = await this.adminService.fetchStats();

    return BaseResponse.successResponse(stats, 'Stats fetched successfully');
  }

  @Post('blogs')
  async createBlog(
    @Body() createBlogDto: CreateBlogDto,
  ): Promise<BaseResponse<Blog>> {
    const blog = await this.adminService.createBlog(createBlogDto);
    return BaseResponse.successResponse(blog, 'Blog created successfully');
  }

  @Get('blogs')
  async findAllBlogs(
    @Query() query: PaginatedQuery,
  ): Promise<PaginatedResponse<Blog[]>> {
    const { data, pagination } = await this.adminService.findAllBlogsPaginated(
      query,
    );
    return PaginatedResponse.successResponse(
      data,
      pagination,
      'Blogs retrieved successfully',
    );
  }

  @Get('blogs/:id')
  async findBlogById(@Param('id') id: string): Promise<BaseResponse<Blog>> {
    const blog = await this.adminService.findBlogById(id);
    return BaseResponse.successResponse(blog, 'Blog retrieved successfully');
  }

  @Put('blogs/:id')
  async updateBlog(
    @Param('id') id: string,
    @Body() updateBlogDto: UpdateBlogDto,
  ): Promise<BaseResponse<Blog>> {
    const updated = await this.adminService.updateBlog(id, updateBlogDto);
    return BaseResponse.successResponse(updated, 'Blog updated successfully');
  }

  @Delete('blogs/:id')
  async removeBlog(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.adminService.removeBlog(id);
    return BaseResponse.successResponse(null, 'Blog deleted successfully');
  }
}
