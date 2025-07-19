import { CreateBlogDto } from '../dto/create-blog.dto';
import { Blog } from '../entity/blog.entity';
import { UpdateBlogDto } from '../dto/update-blog.dto';
import { BlogFilterDto } from '../dto/blog-filter.dto';
export declare class BlogService {
    private logger;
    constructor();
    private readonly blogRepository;
    createBlog(createBlogDto: CreateBlogDto): Promise<Blog>;
    findAllWithFilters(filters: BlogFilterDto): Promise<{
        data: Blog[];
        count: number;
    }>;
    findBlogById(id: string): Promise<Blog>;
    updateBlog(id: string, updateBlogDto: UpdateBlogDto): Promise<Blog>;
    removeBlog(id: string): Promise<void>;
    getBlogCategories(): Promise<string[]>;
}
