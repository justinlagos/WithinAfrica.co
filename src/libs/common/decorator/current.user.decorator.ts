import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
// This decorator can be used in your controllers to access the current user
// For example, in a controller method:
// @Get('profile')
// getProfile(@CurrentUser() user: User) {
//   return user;
// }
