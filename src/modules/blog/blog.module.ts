import { Module } from '@nestjs/common';
import { BlogController } from './controller/blog.controller';
import { BlogService } from './services/blog.service';
import { BlogRepository } from './repository/blog.repository';
import { UserRepository } from '../auth/repository/user.repository';
@Module({
  imports: [],
  controllers: [BlogController],
  providers: [
    UserRepository,
    BlogService,
    BlogRepository
  ],
})
export class BlogModule {}