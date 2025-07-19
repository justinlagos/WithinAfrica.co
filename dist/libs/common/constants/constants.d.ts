export declare const CREATED_AT_COLUMN = "createdAt";
export declare enum UserRole {
    ADMIN = "admin",
    USER = "user"
}
export declare enum UserStatus {
    ACTIVE = "active",
    INACTIVE = "inactive"
}
export declare enum OtpType {
    SIGNUP = "signup",
    WITHDRAWAL = "withdrawal",
    BANK_UPDATE = "bank_update",
    PASSWORD_RESET = "password_reset",
    EMAIL_VERIFICATION = "email_verification"
}
export declare enum VisaStatus {
    DRAFT = "DRAFT",
    SUBMITTED = "SUBMITTED",
    PENDING = "PENDING",
    PROCESSING = "PROCESSING",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    CANCELLED = "CANCELLED",
    EXPIRED = "EXPIRED"
}
export declare enum VisaPurpose {
    TOURISM = "TOURISM",
    BUSINESS = "BUSINESS",
    WORK = "WORK",
    STUDY = "STUDY",
    MEDICAL = "MEDICAL",
    VISIT_FAMILY = "VISIT_FAMILY",
    TRANSIT = "TRANSIT",
    OTHER = "OTHER"
}
export declare enum AmadeusEndpoints {
    HOTEL_BY_CITY = "https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-city",
    HOTEL_BY_GEOCODE = "https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-geocode",
    HOTEL_AUTOCOMPLETE = "https://test.api.amadeus.com/v1/reference-data/locations/hotel",
    HOTEL_OFFERS = "https://test.api.amadeus.com/v3/shopping/hotel-offers",
    HOTEL_RATINGS = "https://test.api.amadeus.com/v2/e-reputation/hotel-sentiments",
    HOTEL_BOOK = "https://test.api.amadeus.com/v1/booking/hotel-bookings",
    HOTEL_BY_HOTEL_ID = "https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-hotels"
}
export declare enum HotelSource {
    BEDBANK = "BEDBANK",
    DIRECTCHAIN = "DIRECTCHAIN",
    ALL = "ALL"
}
export declare enum HotelAmenity {
    WIFI = "WIFI",
    SWIMMING_POOL = "SWIMMING_POOL",
    RESTAURANT = "RESTAURANT",
    AIR_CONDITIONING = "AIR_CONDITIONING",
    FITNESS_CENTER = "FITNESS_CENTER",
    BUSINESS_CENTER = "BUSINESS_CENTER",
    PARKING = "PARKING",
    PETS_ALLOWED = "PETS_ALLOWED",
    JACUZZI = "JACUZZI",
    BEACH = "BEACH",
    BABY_SITTING = "BABY-SITTING",
    MASSAGE = "MASSAGE",
    BAR = "BAR",
    ROOM_SERVICE = "ROOM_SERVICE",
    MINIBAR = "MINIBAR"
}
export declare enum HotelbedsEndpoints {
    AVAILABILITY = "/hotel-api/1.0/hotels",
    CHECK_RATE = "/hotel-api/1.0/checkrates",
    BOOKING = "/hotel-api/1.0/bookings",
    CANCELLATION = "/hotel-api/1.0/bookings/{reference}/cancellation",
    CONTENT_HOTELS = "/hotel-content-api/1.0/hotels",
    CONTENT_RATE_COMMENTS = "/hotel-content-api/1.0/ratecomments"
}
export declare enum RentalType {
    STANDARD = "standard",
    ONE_WAY = "one-way",
    MONTHLY = "monthly"
}
export declare enum VehicleCategory {
    ECONOMY = "economy",
    COMPACT = "compact",
    SUV = "suv"
}
export declare enum TransmissionType {
    MANUAL = "manual",
    AUTOMATIC = "automatic"
}
export declare enum LocationType {
    AIRPORT = "airport",
    CITY = "city"
}
export declare enum TravelStyle {
    BUDGET = "budget",
    MID = "mid",
    LUXURY = "luxury"
}
export type ToolkitCategory = 'VISA_IMMIGRATION' | 'HEALTH_SAFETY' | 'MONEY' | 'CULTURE' | 'TRANSPORTATION' | 'PACKING' | 'EMERGENCY' | 'LANGUAGE';
export declare enum BookingStatus {
    BOOKED = "BOOKED",
    CANCELLED = "CANCELLED"
}
export declare enum ToolkitType {
    CHECKLIST = "Check List",
    TRAVEL_GUIDE = "Travel Guide",
    MAPS = "Maps",
    LOCAL_TIPS = "Local Tips",
    LANGUAGE_GUIDE = "Language Guide"
}
export declare const LCC_AIRLINE_CODES: string[];
export declare enum NotificationType {
    VISA_STATUS_UPDATE = "visa_status_update",
    TRAVEL_ALERT = "travel_alert",
    FLIGHT_UPDATE = "flight_update",
    PROMOTIONAL_OFFER = "promotional_offer",
    TRAVEL_TIP = "travel_tip",
    GENERAL = "general"
}
export declare enum NotificationStatus {
    UNREAD = "unread",
    READ = "read",
    ARCHIVED = "archived"
}
export declare enum VoteType {
    UPVOTE = "upvote",
    DOWNVOTE = "downvote"
}
