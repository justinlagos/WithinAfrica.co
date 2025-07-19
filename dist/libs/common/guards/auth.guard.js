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
exports.AuthGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt = require("jsonwebtoken");
const config_1 = require("../../../config");
const user_repository_1 = require("../../../modules/auth/repository/user.repository");
let AuthGuard = class AuthGuard {
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const authorizationHeader = request.headers['authorization'];
        if (!authorizationHeader) {
            throw new common_1.UnauthorizedException('Unauthorized');
        }
        const [tokenType, token] = authorizationHeader.split(' ');
        if (tokenType !== 'Bearer' || !token) {
            throw new common_1.UnauthorizedException('Unauthorized');
        }
        try {
            const decoded = jwt.verify(token, config_1.Config.JWT_SECRET);
            const user = await this.userRepository.findOne({
                where: { id: decoded.id },
            });
            if (!user) {
                return false;
            }
            request.user = user;
            return true;
        }
        catch {
            throw new common_1.UnauthorizedException('You are not authorized to access this resource');
        }
    }
};
exports.AuthGuard = AuthGuard;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", user_repository_1.UserRepository)
], AuthGuard.prototype, "userRepository", void 0);
exports.AuthGuard = AuthGuard = __decorate([
    (0, common_1.Injectable)()
], AuthGuard);
//# sourceMappingURL=auth.guard.js.map