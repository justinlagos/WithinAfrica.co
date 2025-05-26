import { Exclude } from 'class-transformer';
import { UserRole } from 'src/libs/common/constants/constants';
import { BaseEntity } from 'src/libs/core/base/baseEntity';
import { CommunityTips } from 'src/modules/community-tip/entity/community-tips.entity';
import { USerSavedCommunityTip } from 'src/modules/community-tip/entity/user-saved-community-tips.entity';
import { SavedCountry } from 'src/modules/countries/entity/saved-countries.entity';
import { Notification } from 'src/modules/notifications/entity/notifications.entity';
import { UserSavedToolkit } from 'src/modules/toolkits/entity/saved-toolkits.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { Otp } from './otp.entity';

@Entity('user')
export class User extends BaseEntity {
  @Column({ unique: true, type: 'varchar' })
  email: string;

  @Column({ type: 'varchar', nullable: true })
  firstName: string;

  @Column({ type: 'varchar', nullable: true })
  lastName: string;

  @Exclude()
  @Column({ type: 'varchar', nullable: true })
  password: string;

  @Column({ default: UserRole.USER })
  role: UserRole;

  @Column({ type: 'varchar', nullable: true })
  nationality: string;

  @Column({ type: 'simple-array', nullable: true })
  travelInterests: string[];

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  lastLoginAt: Date;

  @Exclude()
  @Column({ nullable: true })
  oAuthUserId: string;

  @OneToMany(() => Otp, (otp) => otp.user, { cascade: true })
  otps: Otp[];

  @Column({ nullable: true })
  lastSearchedCountry: string | null;

  @OneToMany(() => Notification, (notification) => notification.user, {
    cascade: true,
  })
  notifications: Notification[];

  @OneToMany(() => SavedCountry, (savedCountry) => savedCountry.user, {
    cascade: true,
  })
  savedCountries: SavedCountry[];

  @Column({ default: true, name: 'email_notifications_enabled' })
  emailNotificationsEnabled: boolean;

  @Column({ default: true, name: 'travel_alerts_enabled' })
  travelAlertsEnabled: boolean;

  @Column({ default: true, name: 'visa_status_updates_enabled' })
  visaStatusUpdatesEnabled: boolean;

  @Column({ default: true, name: 'travel_tips_recommendations_enabled' })
  travelTipsRecommendationsEnabled: boolean;

  @Column({ default: true, name: 'promotional_offers_enabled' })
  promotionalOffersEnabled: boolean;

  @Column({ default: true, name: 'newsletter_enabled' })
  newsletterEnabled: boolean;

  @OneToMany(() => UserSavedToolkit, (savedToolkit) => savedToolkit.user, {
    cascade: true,
  })
  savedToolkit: UserSavedToolkit[];

  @OneToMany(() => CommunityTips, (tip) => tip.author)
  tips: CommunityTips[];

  @OneToMany(() => USerSavedCommunityTip, (saved) => saved.user)
  savedTips: USerSavedCommunityTip[];

  @Column({ type: 'simple-array', nullable: true })
  savedLocalTips: string[];
}
