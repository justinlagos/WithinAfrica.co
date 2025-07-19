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
exports.FlightService = void 0;
const common_1 = require("@nestjs/common");
const flight_booking_repository_1 = require("../repository/flight-booking.repository");
const amadeusService_1 = require("../providers/amadeusService");
const util_1 = require("../../../libs/common/helpers/util");
const uuid_1 = require("uuid");
const axios_1 = require("@nestjs/axios");
const flightOffer_repo_1 = require("../repository/flightOffer.repo");
const rxjs_1 = require("rxjs");
let FlightService = class FlightService {
    constructor(bookingRepo, amadeusService, offerRepo, http) {
        this.bookingRepo = bookingRepo;
        this.amadeusService = amadeusService;
        this.offerRepo = offerRepo;
        this.http = http;
        this.sleepMode = false;
    }
    async create(entity) {
        try {
            return await this.bookingRepo.save(entity);
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async findAll() {
        try {
            return await this.bookingRepo.findAll();
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async findById(id) {
        try {
            return await this.bookingRepo.findById(id);
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async update(id, entity) {
        try {
            return await this.bookingRepo.findOneAndUpdate({ id }, entity);
        }
        catch (err) {
            (0, util_1.handleErrorCatch)(err);
        }
    }
    async delete(id) {
        try {
            await this.bookingRepo.delete({ id });
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async getFlight(dto) {
        common_1.Logger.debug('Searching flights via Amadeus', { dto });
        try {
            const offers = await this.amadeusService.getFlightOffers(dto);
            common_1.Logger.debug('Received flight offers', { count: offers.length });
            const page = dto.page || 1;
            const size = dto.size || 10;
            const start = (page - 1) * size;
            const end = start + size;
            const paginated = offers.slice(start, end);
            return { data: paginated, pagination: { total: offers.length, page, size } };
        }
        catch (err) {
            common_1.Logger.error('Amadeus API error', err);
            if (err instanceof common_1.HttpException)
                throw err;
            if (err.response?.status === 400)
                throw new common_1.BadRequestException(err.response.data || err.message);
            if (err.response?.status === 404)
                throw new common_1.NotFoundException('No flights found');
            throw new common_1.InternalServerErrorException(err.message);
        }
    }
    async selectFlight(payload) {
        try {
            const { sessionId, offerId } = payload;
            if (!sessionId || !offerId) {
                throw new common_1.BadRequestException('sessionId and offerId are required.');
            }
            const offers = await this.offerRepo.findBySearchSessionId(sessionId);
            if (!offers.length) {
                throw new common_1.NotFoundException('No flight offers found for this session. Please search again.');
            }
            const found = offers.find(o => o.offerId === offerId);
            if (!found) {
                throw new common_1.BadRequestException('Selected offer not found in this session.');
            }
            const rawOffer = found.rawOffer;
            const locationsDict = found.locations;
            const carriersDict = found.carriers;
            const sid = found.searchSessionId;
            const dto = this.amadeusService.mapRawOfferToDto(rawOffer, sid, locationsDict, carriersDict);
            return dto;
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async findAllBookings(query, userId) {
        try {
            return await this.bookingRepo.findPaginated(query, { where: { userId } });
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async findByBookingReference(reference, userId) {
        try {
            const booking = await this.bookingRepo.findByBookingReference(reference);
            if (!booking || booking.userId !== userId) {
                throw new common_1.NotFoundException('Booking not found');
            }
            return booking;
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async saveBooking(dto, userId) {
        try {
            if (!dto.searchSessionId || !dto.offerId) {
                throw new common_1.BadRequestException('searchSessionId and offerId are required.');
            }
            const offerEntity = await this.offerRepo.findOne({
                where: {
                    searchSessionId: dto.searchSessionId,
                    offerId: dto.offerId,
                },
            });
            if (!offerEntity) {
                throw new common_1.NotFoundException('Selected flight no longer available; please search again.');
            }
            const token = await this.amadeusService.fetchToken();
            const pricedOffer = await this.amadeusService.priceFlightOffer(offerEntity.rawOffer, token);
            const bookingConfirmation = await this.amadeusService.bookFlightOrder(pricedOffer, dto, token);
            const bookingReference = (0, uuid_1.v4)();
            const firstOffer = bookingConfirmation.flightOffers?.[0];
            const firstLeg = firstOffer.itineraries?.[0]?.segments?.[0];
            const bookingToSave = {
                sessionId: dto.searchSessionId,
                offerId: dto.offerId,
                bookingReference,
                userId,
                firstName: dto.passengerDetails[0].firstName,
                lastName: dto.passengerDetails[0].lastName,
                email: dto.passengerDetails[0].email,
                phone: dto.passengerDetails[0].phone,
                passengerDetails: dto.passengerDetails,
                travelAddOns: dto.travelAddOns,
                seatSelection: dto.seatSelection,
                extraOptions: dto.extraOptions,
                flightDetails: bookingConfirmation,
                departureTime: firstLeg.departure.at,
                arrivalTime: firstLeg.arrival.at,
            };
            const saved = await this.bookingRepo.save(bookingToSave);
            return saved;
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async findByIdForUser(id, userId) {
        try {
            const booking = await this.bookingRepo.findById(id);
            if (booking.userId !== userId) {
                throw new common_1.NotFoundException(`Booking ${id} not found for this user`);
            }
            return booking;
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async getBookingWithDetails(bookingId, userId) {
        try {
            const booking = await this.findByIdForUser(bookingId, userId);
            const { sessionId, offerId } = booking;
            const offerEntity = await this.offerRepo.findOne({
                where: { searchSessionId: sessionId, offerId },
            });
            if (!offerEntity) {
                throw new common_1.NotFoundException('Original flight offer not found; please search again.');
            }
            const flightDetails = this.amadeusService.mapRawOfferToDto(offerEntity.rawOffer, sessionId, offerEntity.locations, offerEntity.carriers);
            const { passengerDetails, travelAddOns, seatSelection, extraOptions } = booking;
            return { flightDetails, passengerDetails, travelAddOns, seatSelection, extraOptions };
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async getRawOfferBySessionAndId(sessionId, offerId) {
        try {
            const offerEntity = await this.offerRepo.findOne({ where: { searchSessionId: sessionId, offerId } });
            if (!offerEntity)
                throw new common_1.NotFoundException(`Offer with ID ${offerId} in session ${sessionId} not found`);
            return offerEntity.rawOffer;
        }
        catch (err) {
            return (0, util_1.handleErrorCatch)(err);
        }
    }
    async getSeatMap(sessionId, offerId) {
        try {
            const rawOffer = await this.offerRepo.findOne({ where: { searchSessionId: sessionId, offerId } });
            if (!rawOffer)
                throw new common_1.NotFoundException('Flight offer not found');
            const seatMapRequestPayload = { data: [rawOffer.rawOffer] };
            const token = await this.amadeusService.fetchToken();
            const response = await (0, rxjs_1.lastValueFrom)(this.http.post('https://test.api.amadeus.com/v1/shopping/seatmaps', seatMapRequestPayload, { headers: { Authorization: `Bearer ${token}` } }));
            return response.data;
        }
        catch (err) {
            if (err.response) {
                return (0, util_1.handleErrorCatch)(err);
            }
            return (0, util_1.handleErrorCatch)(err);
        }
    }
};
exports.FlightService = FlightService;
exports.FlightService = FlightService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [flight_booking_repository_1.FlightBookingRepository,
        amadeusService_1.AmadeusService,
        flightOffer_repo_1.FlightOfferRepository,
        axios_1.HttpService])
], FlightService);
//# sourceMappingURL=flight.service.js.map