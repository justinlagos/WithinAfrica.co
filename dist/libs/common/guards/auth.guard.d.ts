import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class AuthGuard implements CanActivate {
    private readonly userRepository;
    canActivate(context: ExecutionContext): Promise<boolean>;
}
