"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogService = void 0;
const common_1 = require("@nestjs/common");
const util_1 = require("../../../libs/common/helpers/util");
const blog_repository_1 = require("../repository/blog.repository");
const typeorm_1 = require("typeorm");
const slugify_1 = require("slugify");
let BlogService = class BlogService {
    constructor() {
        this.logger = new common_1.Logger();
    }
    async createBlog(createBlogDto) {
        try {
            const slug = (0, slugify_1.default)(createBlogDto.topic, { lower: true, strict: true });
            const excerpt = (0, util_1.generateExcerpt)(createBlogDto.content, 25);
            const blog = this.blogRepository.create({
                ...createBlogDto,
                slug,
                excerpt,
            });
            return await this.blogRepository.save(blog);
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async findAllWithFilters(filters) {
        try {
            const { category, feature, search, limit = 10, offset = 0 } = filters;
            const qb = this.blogRepository.createQueryBuilder('blog');
            if (category) {
                qb.andWhere('blog.category = :category', { category });
            }
            const count = await qb.getCount();
            if (feature !== undefined) {
                qb.andWhere('blog.feature = :feature', { feature });
            }
            if (search) {
                qb.andWhere('(LOWER(blog.topic) LIKE LOWER(:search) OR LOWER(blog.content) LIKE LOWER(:search))', { search: `%${search}%` });
            }
            qb.orderBy('blog.date', 'DESC');
            qb.skip(offset).take(limit);
            const data = await qb.getMany();
            return { data, count };
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async findBlogById(id) {
        try {
            const blog = await this.blogRepository.findOne({ where: { id } });
            if (!blog) {
                throw new common_1.NotFoundException(`Blog with id ${id} not found`);
            }
            return blog;
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async updateBlog(id, updateBlogDto) {
        try {
            await this.blogRepository.findOneAndUpdate({ id }, updateBlogDto);
            return await this.findBlogById(id);
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async removeBlog(id) {
        try {
            const { status } = await this.blogRepository.delete({ id });
            if (!status) {
                throw new common_1.NotFoundException(`Blog with id ${id} not found`);
            }
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async getBlogCategories() {
        try {
            const blogs = await this.blogRepository.findAll({
                where: { category: (0, typeorm_1.Not)((0, typeorm_1.IsNull)()) },
            });
            const categorySet = new Set(blogs.map((blog) => blog.category));
            const categories = [...Array.from(categorySet)];
            return categories;
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
};
exports.BlogService = BlogService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", blog_repository_1.BlogRepository)
], BlogService.prototype, "blogRepository", void 0);
exports.BlogService = BlogService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], BlogService);
//# sourceMappingURL=blog.service.js.map