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
var AmadeusService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmadeusService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const flightOffer_repo_1 = require("../repository/flightOffer.repo");
const uuid_1 = require("uuid");
let AmadeusService = AmadeusService_1 = class AmadeusService {
    constructor(http, offerRepo) {
        this.http = http;
        this.offerRepo = offerRepo;
        this.logger = new common_1.Logger(AmadeusService_1.name);
    }
    async fetchToken() {
        const res = await (0, rxjs_1.firstValueFrom)(this.http.post('https://test.api.amadeus.com/v1/security/oauth2/token', new URLSearchParams({
            grant_type: 'client_credentials',
            client_id: process.env.AMADEUS_CLIENT_ID,
            client_secret: process.env.AMADEUS_CLIENT_SECRET,
        }).toString(), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }));
        return res.data.access_token;
    }
    async getFlightOffers(dto) {
        const jt = dto.journeyType?.toLowerCase();
        if (jt == 'roundtrip' && !dto.returnDate) {
            throw new common_1.BadRequestException('Return date is required for round-trip journeys.');
        }
        const token = await this.fetchToken();
        const res = await (0, rxjs_1.firstValueFrom)(this.http.get('https://test.api.amadeus.com/v2/shopping/flight-offers', {
            params: {
                originLocationCode: dto.from,
                destinationLocationCode: dto.to,
                departureDate: dto.departureDate,
                returnDate: dto.returnDate,
                adults: dto.adults,
                travelClass: dto.travelClass?.toUpperCase(),
                nonStop: dto.nonStop || false,
                currencyCode: dto.currency,
            },
            headers: { Authorization: `Bearer ${token}` },
        }));
        const flightOffers = res.data.data;
        if (!Array.isArray(flightOffers) || flightOffers.length === 0) {
            throw new common_1.NotFoundException('No flights were found for the given search.');
        }
        const searchSessionId = (0, uuid_1.v4)();
        const dictionaries = res.data.dictionaries || {};
        const locations = dictionaries.locations || {};
        const carriers = dictionaries.carriers || {};
        const rawInserts = flightOffers.map(o => ({
            searchSessionId,
            offerId: o.id,
            rawOffer: o,
            locations,
            carriers,
        }));
        await this.offerRepo.saveMany(rawInserts);
        return flightOffers.map((offer) => {
            const itin = offer.itineraries[0];
            const seg = itin.segments[0];
            const price = offer.price;
            const originCode = seg.departure.iataCode;
            const destCode = seg.arrival.iataCode;
            const originDict = locations[originCode] || {};
            const destDict = locations[destCode] || {};
            const originName = originDict.cityCode
                ? `${originDict.cityCode}, ${originDict.countryCode}`
                : originCode;
            const destinationName = destDict.cityCode
                ? `${destDict.cityCode}, ${destDict.countryCode}`
                : destCode;
            const airlineCode = seg.operating?.carrierCode || seg.carrierCode;
            const airlineName = carriers[airlineCode] || airlineCode;
            return {
                sessionId: searchSessionId,
                offerId: offer.id,
                flightNumber: `${seg.carrierCode}${seg.number}`,
                airlineCode,
                airlineName,
                flightOrigin: originCode,
                flightDestination: destCode,
                originName,
                destinationName,
                departureTime: seg.departure.at,
                arrivalTime: seg.arrival.at,
                duration: itin.duration,
                price: Number(price.total),
                currency: price.currency,
                availableSeats: offer.numberOfBookableSeats,
                fareSourceCode: offer.pricingOptions?.fareType?.[0] ||
                    offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.fareBasis,
            };
        });
    }
    async priceFlightOffer(rawOffer, token) {
        const payload = {
            data: {
                type: 'flight-offers-pricing',
                flightOffers: [rawOffer],
            },
        };
        this.logger.debug('Pricing flight offer: sending request to Amadeus', {
            endpoint: '/v1/shopping/flight-offers/pricing',
            payload,
        });
        try {
            const start = Date.now();
            const res = await (0, rxjs_1.firstValueFrom)(this.http.post('https://test.api.amadeus.com/v1/shopping/flight-offers/pricing', payload, { headers: { Authorization: `Bearer ${token}` } }));
            const duration = Date.now() - start;
            this.logger.debug('Received price response from Amadeus', {
                status: res.status,
                durationMs: duration,
                dataSnippet: JSON.stringify(res.data).slice(0, 500) + '…',
            });
            const priced = res.data?.data?.flightOffers?.[0];
            if (!priced) {
                this.logger.error('Amadeus returned no priced offer', {
                    fullResponse: res.data,
                });
                throw new common_1.BadRequestException('Failed to price selected flight.');
            }
            return priced;
        }
        catch (err) {
            this.logger.error('Error pricing flight offer with Amadeus', {
                message: err.message,
                status: err.response?.status,
                responseData: err.response?.data,
                stack: err.stack,
            });
            throw new common_1.BadRequestException(err.response?.data?.errors || err.message || 'Failed to price flight offer.');
        }
    }
    async bookFlightOrder(pricedOffer, dto, token) {
        const segments = pricedOffer.itineraries.flatMap(itinerary => itinerary.segments);
        const travelers = dto.passengerDetails.map((p, idx) => ({
            id: `${idx + 1}`,
            dateOfBirth: p.dateOfBirth,
            name: { firstName: p.firstName, lastName: p.lastName },
            gender: p.gender.toUpperCase(),
            contact: {
                emailAddress: p.email,
                phones: [{
                        deviceType: 'MOBILE',
                        countryCallingCode: p.phone.match(/^\+(\d{1,3})/)?.[1] || '',
                        number: p.phone.replace(/\D/g, '').slice(-10),
                    }],
            },
            documents: [{
                    documentType: 'PASSPORT',
                    number: p.passportNumber,
                    issuanceDate: p.passportIssueDate,
                    issuanceLocation: p.passportIssueCountry,
                    issuanceCountry: p.passportIssueCountry,
                    expiryDate: p.passportExpiryDate,
                    nationality: p.nationality,
                    holder: true,
                }],
            seatAssignments: segments.map(segment => ({
                segmentId: segment.id,
                seat: dto.seatSelection.selectedSeats[idx] || null,
            })),
        }));
        const payload = {
            data: {
                type: 'flight-order',
                flightOffers: [pricedOffer],
                travelers,
                remarks: {
                    general: [
                        {
                            subType: 'GENERAL_MISCELLANEOUS',
                            text: `Seat(s): ${dto.seatSelection.selectedSeats?.join(', ') || 'None'}`,
                        },
                    ],
                },
            },
        };
        console.log("TRAVUUUUUU", travelers);
        this.logger.debug('Booking flight order: sending request to Amadeus', {
            endpoint: '/v1/booking/flight-orders',
            payload,
        });
        try {
            const start = Date.now();
            const res = await (0, rxjs_1.firstValueFrom)(this.http.post('https://test.api.amadeus.com/v1/booking/flight-orders', payload, { headers: { Authorization: `Bearer ${token}` } }));
            const duration = Date.now() - start;
            this.logger.debug('Received booking response from Amadeus', {
                status: res.status,
                durationMs: duration,
                dataSnippet: JSON.stringify(res.data).slice(0, 500) + '…',
            });
            if (!res.data?.data) {
                this.logger.error('Amadeus returned no booking data', { fullResponse: res.data });
                throw new common_1.BadRequestException('Amadeus booking failed.');
            }
            return res.data.data;
        }
        catch (err) {
            this.logger.error('Error booking flight order with Amadeus', {
                message: err.message,
                status: err.response?.status,
                responseData: err.response?.data,
                stack: err.stack,
            });
            throw new common_1.BadRequestException(err.response?.data || err.message || 'Failed to book flight order.');
        }
    }
    mapRawOfferToDto(raw, sessionId, locationsDict, carriersDict) {
        const itin = raw.itineraries[0];
        const seg = itin.segments[0];
        const price = raw.price;
        const originCode = seg.departure.iataCode;
        const destCode = seg.arrival.iataCode;
        const originInfo = locationsDict[originCode] || {};
        const destInfo = locationsDict[destCode] || {};
        const originName = originInfo.cityCode
            ? `${originInfo.cityCode}, ${originInfo.countryCode}`
            : originCode;
        const destinationName = destInfo.cityCode
            ? `${destInfo.cityCode}, ${destInfo.countryCode}`
            : destCode;
        const airlineCode = seg.operating?.carrierCode || seg.carrierCode;
        const airlineName = carriersDict[airlineCode] || airlineCode;
        const fareSourceCode = raw.pricingOptions?.fareType?.[0] ||
            raw.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.fareBasis;
        return {
            sessionId,
            offerId: raw.id,
            flightNumber: `${seg.carrierCode}${seg.number}`,
            airlineCode,
            airlineName,
            flightOrigin: originCode,
            flightDestination: destCode,
            originName,
            destinationName,
            departureTime: seg.departure.at,
            arrivalTime: seg.arrival.at,
            duration: itin.duration,
            price: Number(price.total),
            currency: price.currency,
            availableSeats: raw.numberOfBookableSeats,
            fareSourceCode,
        };
    }
    extractLocations(locDict) {
        const out = {};
        for (const [iata, info] of Object.entries(locDict)) {
            out[iata] = info.cityCode
                ? `${info.cityCode}, ${info.countryCode}`
                : iata;
        }
        return out;
    }
    extractCarriers(carDict) {
        return { ...carDict };
    }
    async getSeatMap(flightOrderId, token) {
        try {
            const res = await (0, rxjs_1.firstValueFrom)(this.http.get(`https://test.api.amadeus.com/v1/booking/flight-orders/${flightOrderId}/seatmap`, { headers: { Authorization: `Bearer ${token}` } }));
            if (!res.data) {
                throw new common_1.BadRequestException('No seat map returned by Amadeus');
            }
            return res.data;
        }
        catch (err) {
            throw new common_1.BadRequestException(err.response?.data?.errors || err.message || 'Failed to fetch seat map');
        }
    }
    async getSeatMapBeforeBooking(rawOffer, token) {
        console.log("WTAF", rawOffer);
        const payload = { data: [rawOffer] };
        console.log("WTAF", payload);
        try {
            const res = await (0, rxjs_1.firstValueFrom)(this.http.post('https://test.api.amadeus.com/v1/shopping/seatmaps', payload, { headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                }
            }));
            return res.data.data;
        }
        catch (err) {
            if (err.response?.data) {
                throw new common_1.HttpException(err.response.data, err.response.status);
            }
            throw new common_1.InternalServerErrorException(err.message);
        }
    }
};
exports.AmadeusService = AmadeusService;
exports.AmadeusService = AmadeusService = AmadeusService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        flightOffer_repo_1.FlightOfferRepository])
], AmadeusService);
//# sourceMappingURL=amadeusService.js.map