"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoteType = exports.NotificationStatus = exports.NotificationType = exports.LCC_AIRLINE_CODES = exports.ToolkitType = exports.BookingStatus = exports.TravelStyle = exports.LocationType = exports.TransmissionType = exports.VehicleCategory = exports.RentalType = exports.HotelbedsEndpoints = exports.HotelAmenity = exports.HotelSource = exports.AmadeusEndpoints = exports.VisaPurpose = exports.VisaStatus = exports.OtpType = exports.UserStatus = exports.UserRole = exports.CREATED_AT_COLUMN = void 0;
exports.CREATED_AT_COLUMN = 'createdAt';
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "admin";
    UserRole["USER"] = "user";
})(UserRole || (exports.UserRole = UserRole = {}));
var UserStatus;
(function (UserStatus) {
    UserStatus["ACTIVE"] = "active";
    UserStatus["INACTIVE"] = "inactive";
})(UserStatus || (exports.UserStatus = UserStatus = {}));
var OtpType;
(function (OtpType) {
    OtpType["SIGNUP"] = "signup";
    OtpType["WITHDRAWAL"] = "withdrawal";
    OtpType["BANK_UPDATE"] = "bank_update";
    OtpType["PASSWORD_RESET"] = "password_reset";
    OtpType["EMAIL_VERIFICATION"] = "email_verification";
})(OtpType || (exports.OtpType = OtpType = {}));
var VisaStatus;
(function (VisaStatus) {
    VisaStatus["DRAFT"] = "DRAFT";
    VisaStatus["SUBMITTED"] = "SUBMITTED";
    VisaStatus["PENDING"] = "PENDING";
    VisaStatus["PROCESSING"] = "PROCESSING";
    VisaStatus["APPROVED"] = "APPROVED";
    VisaStatus["REJECTED"] = "REJECTED";
    VisaStatus["CANCELLED"] = "CANCELLED";
    VisaStatus["EXPIRED"] = "EXPIRED";
})(VisaStatus || (exports.VisaStatus = VisaStatus = {}));
var VisaPurpose;
(function (VisaPurpose) {
    VisaPurpose["TOURISM"] = "TOURISM";
    VisaPurpose["BUSINESS"] = "BUSINESS";
    VisaPurpose["WORK"] = "WORK";
    VisaPurpose["STUDY"] = "STUDY";
    VisaPurpose["MEDICAL"] = "MEDICAL";
    VisaPurpose["VISIT_FAMILY"] = "VISIT_FAMILY";
    VisaPurpose["TRANSIT"] = "TRANSIT";
    VisaPurpose["OTHER"] = "OTHER";
})(VisaPurpose || (exports.VisaPurpose = VisaPurpose = {}));
var AmadeusEndpoints;
(function (AmadeusEndpoints) {
    AmadeusEndpoints["HOTEL_BY_CITY"] = "https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-city";
    AmadeusEndpoints["HOTEL_BY_GEOCODE"] = "https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-geocode";
    AmadeusEndpoints["HOTEL_AUTOCOMPLETE"] = "https://test.api.amadeus.com/v1/reference-data/locations/hotel";
    AmadeusEndpoints["HOTEL_OFFERS"] = "https://test.api.amadeus.com/v3/shopping/hotel-offers";
    AmadeusEndpoints["HOTEL_RATINGS"] = "https://test.api.amadeus.com/v2/e-reputation/hotel-sentiments";
    AmadeusEndpoints["HOTEL_BOOK"] = "https://test.api.amadeus.com/v1/booking/hotel-bookings";
    AmadeusEndpoints["HOTEL_BY_HOTEL_ID"] = "https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-hotels";
})(AmadeusEndpoints || (exports.AmadeusEndpoints = AmadeusEndpoints = {}));
var HotelSource;
(function (HotelSource) {
    HotelSource["BEDBANK"] = "BEDBANK";
    HotelSource["DIRECTCHAIN"] = "DIRECTCHAIN";
    HotelSource["ALL"] = "ALL";
})(HotelSource || (exports.HotelSource = HotelSource = {}));
var HotelAmenity;
(function (HotelAmenity) {
    HotelAmenity["WIFI"] = "WIFI";
    HotelAmenity["SWIMMING_POOL"] = "SWIMMING_POOL";
    HotelAmenity["RESTAURANT"] = "RESTAURANT";
    HotelAmenity["AIR_CONDITIONING"] = "AIR_CONDITIONING";
    HotelAmenity["FITNESS_CENTER"] = "FITNESS_CENTER";
    HotelAmenity["BUSINESS_CENTER"] = "BUSINESS_CENTER";
    HotelAmenity["PARKING"] = "PARKING";
    HotelAmenity["PETS_ALLOWED"] = "PETS_ALLOWED";
    HotelAmenity["JACUZZI"] = "JACUZZI";
    HotelAmenity["BEACH"] = "BEACH";
    HotelAmenity["BABY_SITTING"] = "BABY-SITTING";
    HotelAmenity["MASSAGE"] = "MASSAGE";
    HotelAmenity["BAR"] = "BAR";
    HotelAmenity["ROOM_SERVICE"] = "ROOM_SERVICE";
    HotelAmenity["MINIBAR"] = "MINIBAR";
})(HotelAmenity || (exports.HotelAmenity = HotelAmenity = {}));
var HotelbedsEndpoints;
(function (HotelbedsEndpoints) {
    HotelbedsEndpoints["AVAILABILITY"] = "/hotel-api/1.0/hotels";
    HotelbedsEndpoints["CHECK_RATE"] = "/hotel-api/1.0/checkrates";
    HotelbedsEndpoints["BOOKING"] = "/hotel-api/1.0/bookings";
    HotelbedsEndpoints["CANCELLATION"] = "/hotel-api/1.0/bookings/{reference}/cancellation";
    HotelbedsEndpoints["CONTENT_HOTELS"] = "/hotel-content-api/1.0/hotels";
    HotelbedsEndpoints["CONTENT_RATE_COMMENTS"] = "/hotel-content-api/1.0/ratecomments";
})(HotelbedsEndpoints || (exports.HotelbedsEndpoints = HotelbedsEndpoints = {}));
var RentalType;
(function (RentalType) {
    RentalType["STANDARD"] = "standard";
    RentalType["ONE_WAY"] = "one-way";
    RentalType["MONTHLY"] = "monthly";
})(RentalType || (exports.RentalType = RentalType = {}));
var VehicleCategory;
(function (VehicleCategory) {
    VehicleCategory["ECONOMY"] = "economy";
    VehicleCategory["COMPACT"] = "compact";
    VehicleCategory["SUV"] = "suv";
})(VehicleCategory || (exports.VehicleCategory = VehicleCategory = {}));
var TransmissionType;
(function (TransmissionType) {
    TransmissionType["MANUAL"] = "manual";
    TransmissionType["AUTOMATIC"] = "automatic";
})(TransmissionType || (exports.TransmissionType = TransmissionType = {}));
var LocationType;
(function (LocationType) {
    LocationType["AIRPORT"] = "airport";
    LocationType["CITY"] = "city";
})(LocationType || (exports.LocationType = LocationType = {}));
var TravelStyle;
(function (TravelStyle) {
    TravelStyle["BUDGET"] = "budget";
    TravelStyle["MID"] = "mid";
    TravelStyle["LUXURY"] = "luxury";
})(TravelStyle || (exports.TravelStyle = TravelStyle = {}));
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["BOOKED"] = "BOOKED";
    BookingStatus["CANCELLED"] = "CANCELLED";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
var ToolkitType;
(function (ToolkitType) {
    ToolkitType["CHECKLIST"] = "Check List";
    ToolkitType["TRAVEL_GUIDE"] = "Travel Guide";
    ToolkitType["MAPS"] = "Maps";
    ToolkitType["LOCAL_TIPS"] = "Local Tips";
    ToolkitType["LANGUAGE_GUIDE"] = "Language Guide";
})(ToolkitType || (exports.ToolkitType = ToolkitType = {}));
exports.LCC_AIRLINE_CODES = [
    'SM',
    'SM',
    '5H',
    'JX',
    '3O',
    'Q3',
    'FN',
    'FA',
    'FJ',
    'FO',
    'JC',
    'G3',
    'AD',
    'RV',
    'F8',
    'WG',
    'H2',
    'XA',
    'P5',
    'Y4',
    'RH',
    'RED',
    'Y5',
    'MX',
    'VE',
    'Y4',
    'P9',
    'JZ',
    'H6',
    'TR',
    'G4',
    'XP',
    'MX',
    'F9',
    'B6',
    'WN',
    'NK',
    'SY',
    '3K',
    'AK',
    '6E',
    '5J',
    'UO',
    'FZ',
    'JT',
    'R6',
    'ZF',
    'K6',
    'OD',
    '9C',
    'XU',
    'UQ',
    'GT',
    '3U',
    'VD',
    'TR',
    'B0',
    'U2',
    'FR',
    'W6',
    '4U',
    '8J',
    'BE',
    'U9',
    'ST',
    'DJ',
    'NT',
];
var NotificationType;
(function (NotificationType) {
    NotificationType["VISA_STATUS_UPDATE"] = "visa_status_update";
    NotificationType["TRAVEL_ALERT"] = "travel_alert";
    NotificationType["FLIGHT_UPDATE"] = "flight_update";
    NotificationType["PROMOTIONAL_OFFER"] = "promotional_offer";
    NotificationType["TRAVEL_TIP"] = "travel_tip";
    NotificationType["GENERAL"] = "general";
})(NotificationType || (exports.NotificationType = NotificationType = {}));
var NotificationStatus;
(function (NotificationStatus) {
    NotificationStatus["UNREAD"] = "unread";
    NotificationStatus["READ"] = "read";
    NotificationStatus["ARCHIVED"] = "archived";
})(NotificationStatus || (exports.NotificationStatus = NotificationStatus = {}));
var VoteType;
(function (VoteType) {
    VoteType["UPVOTE"] = "upvote";
    VoteType["DOWNVOTE"] = "downvote";
})(VoteType || (exports.VoteType = VoteType = {}));
//# sourceMappingURL=constants.js.map