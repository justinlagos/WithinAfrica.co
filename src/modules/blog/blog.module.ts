import { Module } from '@nestjs/common';
import { UserRepository } from '../auth/repository/user.repository';
import { BlogController } from './controller/blog.controller';
import { BlogRepository } from './repository/blog.repository';
import { BlogService } from './services/blog.service';
@Module({
  imports: [],
  controllers: [BlogController],
  providers: [UserRepository, BlogService, BlogRepository],
})
export class BlogModule {}
