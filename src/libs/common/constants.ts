export const CREATED_AT_COLUMN = 'createdAt';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export enum OtpType {
  SIGNUP = 'signup',
  WITHDRAWAL = 'withdrawal',
  BANK_UPDATE = 'bank_update',
}

export enum VisaStatus {
  PENDING = 'pending',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

export enum RentalType {
  STANDARD = 'standard',
  ONE_WAY = 'one-way',
  MONTHLY = 'monthly',
}

export enum VehicleCategory {
  ECONOMY = 'economy',
  COMPACT = 'compact',
  SUV = 'suv',
}

export enum TransmissionType {
  MANUAL = 'manual',
  AUTOMATIC = 'automatic',
}

export enum LocationType {
  AIRPORT = 'airport',
  CITY = 'city',
}
