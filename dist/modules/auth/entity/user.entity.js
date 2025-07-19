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
exports.User = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const constants_1 = require("../../../libs/common/constants/constants");
const baseEntity_1 = require("../../../libs/core/base/baseEntity");
const community_tips_entity_1 = require("../../community-tip/entity/community-tips.entity");
const saved_countries_entity_1 = require("../../countries/entity/saved-countries.entity");
const notifications_entity_1 = require("../../notifications/entity/notifications.entity");
const saved_toolkits_entity_1 = require("../../toolkits/entity/saved-toolkits.entity");
const typeorm_1 = require("typeorm");
const otp_entity_1 = require("./otp.entity");
const user_toolkit_entity_1 = require("../../toolkits/entity/user-toolkit.entity");
let User = class User extends baseEntity_1.BaseEntity {
    static _OPENAPI_METADATA_FACTORY() {
        return { email: { required: true, type: () => String }, firstName: { required: true, type: () => String }, lastName: { required: true, type: () => String }, password: { required: true, type: () => String }, role: { required: true, enum: require("../../../libs/common/constants/constants").UserRole }, nationality: { required: true, type: () => String }, travelInterests: { required: true, type: () => [String] }, isActive: { required: true, type: () => Boolean }, lastLoginAt: { required: true, type: () => Date }, oAuthUserId: { required: true, type: () => String }, otps: { required: true, type: () => [require("./otp.entity").Otp] }, lastSearchedCountry: { required: true, type: () => String, nullable: true }, notifications: { required: true, type: () => [require("../../notifications/entity/notifications.entity").Notification] }, savedCountries: { required: true, type: () => [require("../../countries/entity/saved-countries.entity").SavedCountry] }, emailNotificationsEnabled: { required: true, type: () => Boolean }, travelAlertsEnabled: { required: true, type: () => Boolean }, visaStatusUpdatesEnabled: { required: true, type: () => Boolean }, travelTipsRecommendationsEnabled: { required: true, type: () => Boolean }, promotionalOffersEnabled: { required: true, type: () => Boolean }, newsletterEnabled: { required: true, type: () => Boolean }, savedToolkit: { required: true, type: () => [require("../../toolkits/entity/saved-toolkits.entity").UserSavedToolkit] }, tips: { required: true, type: () => [require("../../community-tip/entity/community-tips.entity").CommunityTips] }, savedLocalTips: { required: true, type: () => [String] }, userToolkits: { required: true, type: () => [require("../../toolkits/entity/user-toolkit.entity").UserToolkit] } };
    }
};
exports.User = User;
__decorate([
    (0, typeorm_1.Column)({ unique: true, type: 'varchar' }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], User.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], User.prototype, "lastName", void 0);
__decorate([
    (0, class_transformer_1.Exclude)(),
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: constants_1.UserRole.USER }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], User.prototype, "nationality", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], User.prototype, "travelInterests", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], User.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], User.prototype, "lastLoginAt", void 0);
__decorate([
    (0, class_transformer_1.Exclude)(),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "oAuthUserId", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => otp_entity_1.Otp, (otp) => otp.user, { cascade: true }),
    __metadata("design:type", Array)
], User.prototype, "otps", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "lastSearchedCountry", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => notifications_entity_1.Notification, (notification) => notification.user, {
        cascade: true,
    }),
    __metadata("design:type", Array)
], User.prototype, "notifications", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => saved_countries_entity_1.SavedCountry, (savedCountry) => savedCountry.user, {
        cascade: true,
    }),
    __metadata("design:type", Array)
], User.prototype, "savedCountries", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true, name: 'email_notifications_enabled' }),
    __metadata("design:type", Boolean)
], User.prototype, "emailNotificationsEnabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true, name: 'travel_alerts_enabled' }),
    __metadata("design:type", Boolean)
], User.prototype, "travelAlertsEnabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true, name: 'visa_status_updates_enabled' }),
    __metadata("design:type", Boolean)
], User.prototype, "visaStatusUpdatesEnabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true, name: 'travel_tips_recommendations_enabled' }),
    __metadata("design:type", Boolean)
], User.prototype, "travelTipsRecommendationsEnabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true, name: 'promotional_offers_enabled' }),
    __metadata("design:type", Boolean)
], User.prototype, "promotionalOffersEnabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true, name: 'newsletter_enabled' }),
    __metadata("design:type", Boolean)
], User.prototype, "newsletterEnabled", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => saved_toolkits_entity_1.UserSavedToolkit, (savedToolkit) => savedToolkit.user, {
        cascade: true,
    }),
    __metadata("design:type", Array)
], User.prototype, "savedToolkit", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => community_tips_entity_1.CommunityTips, (tip) => tip.author),
    __metadata("design:type", Array)
], User.prototype, "tips", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], User.prototype, "savedLocalTips", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => user_toolkit_entity_1.UserToolkit, (tk) => tk.user, { cascade: true }),
    __metadata("design:type", Array)
], User.prototype, "userToolkits", void 0);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)('user')
], User);
//# sourceMappingURL=user.entity.js.map