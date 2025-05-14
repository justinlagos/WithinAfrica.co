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
  PASSWORD_RESET = 'password_reset',
  EMAIL_VERIFICATION = 'email_verification',
}

export enum VisaStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}
export enum VisaPurpose {
  TOURISM = 'TOURISM',
  BUSINESS = 'BUSINESS',
  WORK = 'WORK',
  STUDY = 'STUDY',
  MEDICAL = 'MEDICAL',
  VISIT_FAMILY = 'VISIT_FAMILY',
  TRANSIT = 'TRANSIT',
  OTHER = 'OTHER',
}

export enum AmadeusEndpoints {
  HOTEL_BY_CITY = '/v1/reference-data/locations/hotels/by-city',
  HOTEL_BY_GEOCODE = '/v1/reference-data/locations/hotels/by-geocode',
  HOTEL_AUTOCOMPLETE = '/v1/reference-data/locations/hotel',
  HOTEL_OFFERS = '/v3/shopping/hotel-offers',
  HOTEL_RATINGS = '/v2/e-reputation/hotel-sentiments',
  HOTEL_BOOK = '/v1/booking/hotel-bookings',
  HOTEL_BY_HOTEL_ID = '/v1/reference-data/locations/hotels/by-hotels',
}

export enum HotelSource {
  BEDBANK = 'BEDBANK',
  DIRECTCHAIN = 'DIRECTCHAIN',
  ALL = 'ALL',
}

export enum HotelAmenity {
  WIFI = 'WIFI',
  SWIMMING_POOL = 'SWIMMING_POOL',
  RESTAURANT = 'RESTAURANT',
  AIR_CONDITIONING = 'AIR_CONDITIONING',
  FITNESS_CENTER = 'FITNESS_CENTER',
  BUSINESS_CENTER = 'BUSINESS_CENTER',
  PARKING = 'PARKING',
  PETS_ALLOWED = 'PETS_ALLOWED',
  JACUZZI = 'JACUZZI',
  BEACH = 'BEACH',
  BABY_SITTING = 'BABY-SITTING',
  MASSAGE = 'MASSAGE',
  BAR = 'BAR',
  ROOM_SERVICE = 'ROOM_SERVICE',
  MINIBAR = 'MINIBAR',
}
export enum HotelbedsEndpoints {
  AVAILABILITY = '/hotel-api/1.0/hotels',
  CHECK_RATE = '/hotel-api/1.0/checkrates',
  BOOKING = '/hotel-api/1.0/bookings',
  CANCELLATION = '/hotel-api/1.0/bookings/{reference}/cancellation',
  CONTENT_HOTELS = '/hotel-content-api/1.0/hotels',
  CONTENT_RATE_COMMENTS = '/hotel-content-api/1.0/ratecomments',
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
export enum TravelStyle {
  BUDGET = 'budget',
  MID = 'mid',
  LUXURY = 'luxury',
}
export enum ToolkitCategory {
  VISA = 'Visa & Immigration',
  HEALTH = 'Health & Safety',
  MONEY = 'Money Matters',
  CULTURE = 'Local Culture',
  TRANSPORT = 'Transportation',
  PACKING = 'Packing Guide',
}

export enum BookingStatus {
  BOOKED = 'BOOKED',
  CANCELLED = 'CANCELLED',
}