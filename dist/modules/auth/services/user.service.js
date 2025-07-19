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
var UserService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("../../../libs/common");
const util_1 = require("../../../libs/common/helpers/util");
const password_encoder_1 = require("../../../libs/common/password-encoder/password.encoder");
const flight_booking_repository_1 = require("../../flight/repository/flight-booking.repository");
const hotels_repository_1 = require("../../hotel/repository/hotels.repository");
const visa_repository_1 = require("../../visa/repository/visa.repository");
const user_toolkit_repository_1 = require("../../toolkits/repository/user-toolkit.repository");
const user_repository_1 = require("../repository/user.repository");
let UserService = UserService_1 = class UserService {
    constructor() {
        this.logger = new common_1.Logger(UserService_1.name);
    }
    async getAuthenticatedUser(user) {
        try {
            return this.userRepository.findOne({
                where: { id: user.id },
                select: [
                    'id',
                    'email',
                    'lastSearchedCountry',
                    'firstName',
                    'lastName',
                    'savedCountries',
                    'savedLocalTips',
                    'savedToolkit',
                    'emailNotificationsEnabled',
                    'travelAlertsEnabled',
                    'visaStatusUpdatesEnabled',
                    'travelTipsRecommendationsEnabled',
                    'promotionalOffersEnabled',
                    'newsletterEnabled',
                    'lastSearchedCountry',
                    'isActive',
                    'nationality',
                    'travelInterests',
                    'role',
                    'lastLoginAt',
                ],
            });
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async updateUser(data, user) {
        try {
            const updatedUser = await this.userRepository.findOneAndUpdate({ id: user.id }, data);
            if (!updatedUser) {
                throw new Error('User not found or could not be updated');
            }
            return {
                id: updatedUser.id,
                email: updatedUser.email,
                firstName: updatedUser.firstName,
                lastName: updatedUser.lastName,
                savedCountries: updatedUser.savedCountries,
                savedLocalTips: updatedUser.savedLocalTips,
                savedToolkit: updatedUser.savedToolkit,
                emailNotificationsEnabled: updatedUser.emailNotificationsEnabled,
                travelAlertsEnabled: updatedUser.travelAlertsEnabled,
                visaStatusUpdatesEnabled: updatedUser.visaStatusUpdatesEnabled,
                travelTipsRecommendationsEnabled: updatedUser.travelTipsRecommendationsEnabled,
                promotionalOffersEnabled: updatedUser.promotionalOffersEnabled,
                newsletterEnabled: updatedUser.newsletterEnabled,
                createdAt: updatedUser.createdAt,
                updatedAt: updatedUser.updatedAt,
                nationality: updatedUser.nationality,
                travelInterests: updatedUser.travelInterests,
                lastSearchedCountry: updatedUser.lastSearchedCountry,
                isActive: updatedUser.isActive,
                role: updatedUser.role,
                lastLoginAt: updatedUser.lastLoginAt,
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async changePassword(data, user) {
        try {
            const { oldPassword, newPassword, confirmPassword } = data;
            if (newPassword !== confirmPassword) {
                throw new Error('New password and confirmation do not match');
            }
            const userExist = await this.userRepository.findOne({
                where: { id: user.id },
            });
            if (!userExist) {
                throw new Error('User not found');
            }
            const isMatch = await password_encoder_1.PasswordEncoder.compare(oldPassword, userExist.password);
            if (!isMatch) {
                throw new Error('Old password is incorrect');
            }
            const hashedPassword = await password_encoder_1.PasswordEncoder.hash(newPassword);
            userExist.password = hashedPassword;
            const updatedUser = await this.userRepository.save(userExist);
            return { id: updatedUser.id, email: updatedUser.email };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getDashboard(user) {
        try {
            const userExist = await this.userRepository.findOne({
                where: { id: user.id },
            });
            if (!userExist) {
                throw new Error('User not found');
            }
            const visaCount = await this.visaRepository.count({
                where: { email: user.email },
            });
            const totalFlights = await this.flightBookingRepo.count({
                where: { userId: user.id },
            });
            const allBookings = await this.flightBookingRepo.findAll({
                where: { userId: user.id },
            });
            const now = new Date();
            const upcomingFlights = allBookings.filter((b) => b.departureTime instanceof Date && b.departureTime > now);
            const upcomingFlightSummaries = upcomingFlights.map((b) => ({
                bookingReference: b.bookingReference,
                departureTime: b.departureTime.toISOString(),
            }));
            const acceptedVisaCount = await this.visaRepository.count({
                where: {
                    email: user.email,
                    status: common_2.VisaStatus.APPROVED,
                },
            });
            const rejectedVisaCount = await this.visaRepository.count({
                where: {
                    email: user.email,
                    status: common_2.VisaStatus.REJECTED,
                },
            });
            const bookedHotelsCount = await this.hotelRepository.count({
                where: {
                    userId: user.id,
                    status: common_2.BookingStatus.BOOKED,
                },
            });
            return {
                visaCount: visaCount || 0,
                acceptedVisaCount: acceptedVisaCount,
                rejectedVisaCount: rejectedVisaCount,
                savedCountriesCount: userExist.savedCountries?.length || 0,
                flightsCount: totalFlights,
                upComingVisaCount: visaCount,
                lastSearchedCountry: userExist.lastSearchedCountry,
                travelInterests: userExist.travelInterests,
                bookedHotelsCount: bookedHotelsCount,
                upcomingFlightsCount: upcomingFlights.length,
                upcomingFlights: upcomingFlightSummaries,
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getUserNotificationsPreferences(user) {
        try {
            const userExist = await this.userRepository.findOne({
                where: { id: user.id },
            });
            if (!userExist) {
                throw new Error('User not found');
            }
            return {
                emailNotificationsEnabled: userExist.emailNotificationsEnabled,
                travelAlertsEnabled: userExist.travelAlertsEnabled,
                visaStatusUpdatesEnabled: userExist.visaStatusUpdatesEnabled,
                travelTipsRecommendationsEnabled: userExist.travelTipsRecommendationsEnabled,
                promotionalOffersEnabled: userExist.promotionalOffersEnabled,
                newsletterEnabled: userExist.newsletterEnabled,
            };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async updateUserNotificationsPreferences(updatePreferencesDto, user) {
        const userExist = await this.userRepository.findOne({
            where: { id: user.id },
        });
        if (!userExist) {
            throw new common_1.NotFoundException('User not found');
        }
        const fieldsToUpdate = Object.entries(updatePreferencesDto)
            .filter(([, value]) => value !== undefined)
            .reduce((acc, [key, value]) => {
            acc[key] = value;
            return acc;
        }, {});
        if (Object.keys(fieldsToUpdate).length === 0) {
            return userExist;
        }
        Object.assign(userExist, fieldsToUpdate);
        const updatedUser = await this.userRepository.save(userExist);
        return updatedUser;
    }
    async getUserSavedToolkits(user) {
        try {
            const userExist = await this.userRepository.findOne({
                where: { id: user.id },
                relations: ['savedToolkit'],
            });
            if (!userExist) {
                throw new Error('User not found');
            }
            return userExist.savedToolkit;
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getUserSavedLocalTips(user) {
        try {
            const userExist = await this.userRepository.findOne({
                where: { id: user.id },
            });
            if (!userExist) {
                throw new Error('User not found');
            }
            return userExist.savedLocalTips;
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async createToolkit(user, dto) {
        try {
            const ent = this.tkRepo.create({ ...dto, userId: user.id });
            const saved = await this.tkRepo.save(ent);
            const { id, title, type, description, downloadUrl } = saved;
            return { id, title, type, description, downloadUrl };
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async listToolkits(user) {
        try {
            const all = await this.tkRepo.findAll({ where: { userId: user.id } });
            return all.map((k) => ({
                id: k.id,
                title: k.title,
                type: k.type,
                description: k.description,
                downloadUrl: k.downloadUrl,
            }));
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async getToolkit(user, id) {
        try {
            const k = await this.tkRepo.findOne({ where: { userId: user.id, id } });
            if (!k)
                throw new common_1.NotFoundException('Toolkit not found');
            const { title, type, description, downloadUrl } = k;
            return { id: k.id, title, type, description, downloadUrl };
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async getDownloadUrl(user, id) {
        try {
            const k = await this.tkRepo.findOne({ where: { userId: user.id, id } });
            if (!k)
                throw new common_1.NotFoundException('Toolkit not found');
            return k.downloadUrl || null;
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async updateToolkit(user, id, dto) {
        try {
            const k = await this.tkRepo.findOne({ where: { userId: user.id, id } });
            if (!k)
                throw new common_1.NotFoundException('Toolkit not found');
            Object.assign(k, dto);
            const saved = await this.tkRepo.save(k);
            const { title, type, description, downloadUrl } = saved;
            return { id: saved.id, title, type, description, downloadUrl };
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async deleteToolkit(user, id) {
        try {
            const { status } = await this.tkRepo.delete({ userId: user.id, id });
            if (!status) {
                throw new common_1.NotFoundException('Toolkit not found');
            }
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
};
exports.UserService = UserService;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", hotels_repository_1.HotelRepository)
], UserService.prototype, "hotelRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", user_repository_1.UserRepository)
], UserService.prototype, "userRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", flight_booking_repository_1.FlightBookingRepository)
], UserService.prototype, "flightBookingRepo", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", visa_repository_1.VisaRepository)
], UserService.prototype, "visaRepository", void 0);
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", user_toolkit_repository_1.UserToolkitRepository)
], UserService.prototype, "tkRepo", void 0);
exports.UserService = UserService = UserService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], UserService);
//# sourceMappingURL=user.service.js.map