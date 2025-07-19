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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const common_2 = require("../../../libs/common");
const roles_decorator_1 = require("../../../libs/common/decorator/roles.decorator");
const auth_guard_1 = require("../../../libs/common/guards/auth.guard");
const roles_guard_1 = require("../../../libs/common/guards/roles.guard");
const base_response_1 = require("../../../libs/core/base/base.response");
const blog_filter_dto_1 = require("../dto/blog-filter.dto");
const create_blog_dto_1 = require("../dto/create-blog.dto");
const update_blog_dto_1 = require("../dto/update-blog.dto");
const blog_service_1 = require("../services/blog.service");
let BlogController = class BlogController {
    constructor(blogService) {
        this.blogService = blogService;
    }
    async createBlog(createBlogDto) {
        const blog = await this.blogService.createBlog(createBlogDto);
        return base_response_1.BaseResponse.successResponse(blog, 'Blog created successfully');
    }
    async findAllBlogs(filters) {
        const { data, count } = await this.blogService.findAllWithFilters(filters);
        return base_response_1.BaseResponse.successResponse({ data, count }, 'Blogs retrieved successfully');
    }
    async findBlogById(id) {
        const blog = await this.blogService.findBlogById(id);
        return base_response_1.BaseResponse.successResponse(blog, 'Blog retrieved successfully');
    }
    async updateBlog(id, updateBlogDto) {
        const updated = await this.blogService.updateBlog(id, updateBlogDto);
        return base_response_1.BaseResponse.successResponse(updated, 'Blog updated successfully');
    }
    async removeBlog(id) {
        await this.blogService.removeBlog(id);
        return base_response_1.BaseResponse.successResponse(null, 'Blog deleted successfully');
    }
    async findAllBlogsCategories() {
        const categories = await this.blogService.getBlogCategories();
        return base_response_1.BaseResponse.successResponse({ data: categories }, 'categories retrived successfully');
    }
};
exports.BlogController = BlogController;
__decorate([
    (0, common_1.Post)('blogs'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(common_2.UserRole.ADMIN),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_blog_dto_1.CreateBlogDto]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "createBlog", null);
__decorate([
    (0, common_1.Get)('blogs'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [blog_filter_dto_1.BlogFilterDto]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "findAllBlogs", null);
__decorate([
    (0, common_1.Get)('blogs/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "findBlogById", null);
__decorate([
    (0, common_1.Put)('blogs/:id'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(common_2.UserRole.ADMIN),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_blog_dto_1.UpdateBlogDto]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "updateBlog", null);
__decorate([
    (0, common_1.Delete)('blogs/:id'),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(common_2.UserRole.ADMIN),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "removeBlog", null);
__decorate([
    (0, common_1.Get)('blog-categories'),
    openapi.ApiResponse({ status: 200 }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "findAllBlogsCategories", null);
exports.BlogController = BlogController = __decorate([
    (0, common_1.Controller)({
        path: 'admin',
        version: '1',
    }),
    __metadata("design:paramtypes", [blog_service_1.BlogService])
], BlogController);
//# sourceMappingURL=blog.controller.js.map