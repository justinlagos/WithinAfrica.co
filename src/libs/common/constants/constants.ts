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
  HOTEL_BY_CITY = 'https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-city',
  HOTEL_BY_GEOCODE = 'https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-geocode',
  HOTEL_AUTOCOMPLETE = 'https://test.api.amadeus.com/v1/reference-data/locations/hotel',
  HOTEL_OFFERS = 'https://test.api.amadeus.com/v3/shopping/hotel-offers',
  HOTEL_RATINGS = 'https://test.api.amadeus.com/v2/e-reputation/hotel-sentiments',
  HOTEL_BOOK = 'https://test.api.amadeus.com/v1/booking/hotel-bookings',
  HOTEL_BY_HOTEL_ID = 'https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-hotels',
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
export type ToolkitCategory =
  | 'VISA_IMMIGRATION'
  | 'HEALTH_SAFETY'
  | 'MONEY'
  | 'CULTURE'
  | 'TRANSPORTATION'
  | 'PACKING'
  | 'EMERGENCY'
  | 'LANGUAGE';

export enum BookingStatus {
  BOOKED = 'BOOKED',
  CANCELLED = 'CANCELLED',
}

export enum ToolkitType {
  CHECKLIST = 'Check List',
  TRAVEL_GUIDE = 'Travel Guide',
  MAPS = 'Maps',
  LOCAL_TIPS = 'Local Tips',
  LANGUAGE_GUIDE = 'Language Guide',
}

export const LCC_AIRLINE_CODES: string[] = [
  // Africa & Middle East
  'SM', // Air Arabia Egypt
  'SM', // Air Cairo
  '5H', // Fly540
  'JX', // Jambojet
  '3O', // Air Arabia Maroc
  'Q3', // Green Africa Airways
  'FN', // Fastjet
  'FA', // FlySafair
  'FJ', // Fastjet Zimbabwe
  // Latin America
  'FO', // Flybondi
  'JC', // JetSmart
  'G3', // Gol Transportes Aéreos
  'AD', // Azul Linhas Aéreas
  // North America
  'RV', // Air Canada Rouge
  'F8', // Flair Airlines
  'WG', // Sunwing Airlines
  'H2', // Sky Airline
  'XA', // Clic Air
  'P5', // Wingo
  'Y4', // Volaris Costa Rica
  'RH', // Arajet
  'RED', // RED Air
  'Y5', // Volaris El Salvador
  'MX', // Mexicana de Aviación (revived)
  'VE', // Viva (Mexico)
  'Y4', // Volaris
  'P9', // Paranair
  'JZ', // JetSmart Perú
  'H6', // Sky Airline Perú
  'TR', // InterCaribbean Airways (charter)
  // US Ultra‑LCCs
  'G4', // Allegiant Air
  'XP', // Avelo Airlines
  'MX', // Breeze Airways (callsign “Moxy”)
  'F9', // Frontier Airlines
  'B6', // JetBlue Airways
  'WN', // Southwest Airlines
  'NK', // Spirit Airlines
  'SY', // Sun Country Airlines
  '3K', // Jetstar Asia
  // Asia‑Pacific
  'AK', // AirAsia
  '6E', // IndiGo
  '5J', // Cebu Pacific
  'UO', // HK Express
  'FZ', // Flydubai
  'JT', // Lion Air
  'R6', // Kam Air (Afghanistan)
  'ZF', // FlyOne Armenia
  'K6', // Fly Dhaka Airlines
  'OD', // Cambodia Airways
  '9C', // Spring Airlines
  'XU', // Ruili Airlines
  'UQ', // Lucky Air
  'GT', // Tianjin Airlines
  '3U', // Sichuan Airlines
  'VD', // VietJet Air
  'TR', // Scoot (Singapore) – same as InterCaribbean code clash
  'B0', // Urumqi Air
  // Europe
  'U2', // easyJet
  'FR', // Ryanair
  'W6', // Wizz Air
  '4U', // Germanwings (merged into Eurowings)
  '8J', // Transavia
  'BE', // Flybe (revived)
  'U9', // Ural Airlines (charter/low cost)
  'ST', // Germania (defunct)
  // Australasia
  'DJ', // Virgin Australia (low‑fare on some routes)
  'NT', // Air New Zealand Link (state carrier but short haul low cost)
];

export enum NotificationType {
  VISA_STATUS_UPDATE = 'visa_status_update',
  TRAVEL_ALERT = 'travel_alert',
  FLIGHT_UPDATE = 'flight_update',
  PROMOTIONAL_OFFER = 'promotional_offer',
  TRAVEL_TIP = 'travel_tip',
  GENERAL = 'general',
}

export enum NotificationStatus {
  UNREAD = 'unread',
  READ = 'read',
  ARCHIVED = 'archived',
}

export enum VoteType {
  UPVOTE = 'upvote',
  DOWNVOTE = 'downvote',
}
