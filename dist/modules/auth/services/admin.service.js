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
var AdminService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const rental_repository_1 = require("../../cars/repository/rental.repository");
const visa_repository_1 = require("../../visa/repository/visa.repository");
const user_repository_1 = require("../repository/user.repository");
let AdminService = AdminService_1 = class AdminService {
    constructor() {
        this.logger = new common_1.Logger(AdminService_1.name);
    }
    async getAuthenticatedUser(user) {
        this.logger.log('Fetching authenticated user');
        const { password, ...userWithoutPassword } = user;
        this.logger.log('Authenticated user fetched successfully');
        return userWithoutPassword;
    }
    async updateUser(updateUserDto, user) {
        this.logger.log('Updating user');
        return { ...user, ...updateUserDto };
    }
    async fetchStats() {
        this.logger.log('Fetching stats');
        const totalUsers = await this.userRepository.count();
        this.logger.log(`Total users: ${totalUsers}`);
        const activeUsers = await this.userRepository.count({
            where: { isActive: true },
        });
        this.logger.log(`Active users: ${activeUsers}`);
        const totalVisaApplications = await this.visaRepository.count();
        const totalRentalVehicle = await this.rentalRepository.count();
        try {
            return {
                totalUsers,
                activeUsers,
                inactiveUsers: totalUsers - activeUsers,
                totalVisaApplications,
                totalRentalVehicle,
                numberofVisaChecks: 2,
                numberofEVisaApplication: 2,
                numberofHotelChecks: 2,
                numberofRentedCars: 2,
                latestSignup: '2025-04-26T07:54:41.326Z',
                latestVisaCheck: '2025-04-26T07:54:41.326Z',
                latestTravelCheck: '2025-04-26T07:54:41.326Z',
                latestTravelCheckStatus: 'approved',
                latestTravelCheckStatusDate: '2025-04-26T07:54:41.326Z',
            };
        }
        catch (error) {
            this.logger.error('Error fetching stats', error);
            throw new Error('Error fetching stats');
        }
    }
};
exports.AdminService = AdminService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", user_repository_1.UserRepository)
], AdminService.prototype, "userRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", visa_repository_1.VisaRepository)
], AdminService.prototype, "visaRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", rental_repository_1.RentalRepository)
], AdminService.prototype, "rentalRepository", void 0);
exports.AdminService = AdminService = AdminService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AdminService);
//# sourceMappingURL=admin.service.js.map