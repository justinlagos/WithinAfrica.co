import { BaseResponse } from 'src/libs/core/base/base.response';
import { BlogFilterDto } from '../dto/blog-filter.dto';
import { CreateBlogDto } from '../dto/create-blog.dto';
import { UpdateBlogDto } from '../dto/update-blog.dto';
import { Blog } from '../entity/blog.entity';
import { BlogService } from '../services/blog.service';
export declare class BlogController {
    private readonly blogService;
    constructor(blogService: BlogService);
    createBlog(createBlogDto: CreateBlogDto): Promise<BaseResponse<Blog>>;
    findAllBlogs(filters: BlogFilterDto): Promise<BaseResponse<{
        data: Blog[];
        count: number;
    }>>;
    findBlogById(id: string): Promise<BaseResponse<Blog>>;
    updateBlog(id: string, updateBlogDto: UpdateBlogDto): Promise<BaseResponse<Blog>>;
    removeBlog(id: string): Promise<BaseResponse<null>>;
    findAllBlogsCategories(): Promise<BaseResponse<{
        data: string[];
    }>>;
}
