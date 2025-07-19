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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var AmadeusService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmadeusService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("../../../config");
const constants_1 = require("../../../libs/common/constants/constants");
const util_1 = require("../../../libs/common/helpers/util");
const countries_1 = require("../../../libs/common/countries/countries");
const hotels_repository_1 = require("../repository/hotels.repository");
const common_2 = require("@nestjs/common");
let AmadeusService = AmadeusService_1 = class AmadeusService {
    constructor(amadeusClient, hotelRepository) {
        this.amadeusClient = amadeusClient;
        this.hotelRepository = hotelRepository;
        this.logger = new common_1.Logger(AmadeusService_1.name);
        this.accessToken = null;
        this.tokenExpiry = 0;
    }
    async getAccessToken() {
        const now = Date.now();
        if (this.accessToken && this.tokenExpiry > now)
            return this.accessToken;
        try {
            const params = new URLSearchParams();
            params.append('grant_type', 'client_credentials');
            params.append('client_id', config_1.Config.AMADEUS_CLIENT_ID);
            params.append('client_secret', config_1.Config.AMADEUS_CLIENT_SECRET);
            const response = await this.amadeusClient.post('https://test.api.amadeus.com/v1/security/oauth2/token', params.toString(), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
            this.accessToken = response.data.access_token;
            this.tokenExpiry = now + response.data.expires_in * 1000;
            this.logger.debug('Amadeus access token acquired');
            this.logger.debug(`Retrieved Amadeus token: ${this.accessToken}`);
            return this.accessToken;
        }
        catch (error) {
            this.logger.error('Token acquisition failed', error?.response?.data || error.message);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    generateInvoice(user, bookingRef, offerId, hotelId) {
        return {
            invoiceId: `INV-${bookingRef}`,
            customer: user.firstName && user.lastName
                ? `${user.firstName} ${user.lastName}`
                : `User-${user.id}`,
            userEmail: user.email,
            offerId,
            hotelId,
            amount: 'N/A (Demo)',
            status: 'BOOKED',
            date: new Date().toISOString(),
        };
    }
    async searchHotels(payload) {
        try {
            const token = await this.getAccessToken();
            const { destination, checkInDate, checkOutDate, guests, page = 1, size = 10 } = payload;
            this.logger.debug(`Searching hotels for cityCode=${destination}, checkIn=${checkInDate}, checkOut=${checkOutDate}, guests=${guests}`);
            let allHotelsInCity = [];
            let total = 0;
            try {
                const cityResponse = await this.amadeusClient.get(constants_1.AmadeusEndpoints.HOTEL_BY_CITY, {
                    headers: { Authorization: `Bearer ${token}` },
                    params: {
                        cityCode: destination,
                        radius: payload.radius || 10,
                        radiusUnit: 'KM',
                        hotelSource: 'ALL',
                    },
                });
                allHotelsInCity = cityResponse.data?.data || [];
                total = allHotelsInCity.length;
                if (!total) {
                    return { hotels: [], total: 0, message: `No hotels found in ${destination}.` };
                }
            }
            catch (error) {
                if (error.response?.data?.errors?.[0]?.code === 895 || error.response?.status === 400) {
                    this.logger.warn(`Amadeus returned 895 — No hotels found for ${destination}`);
                    return { hotels: [], total: 0, message: `No hotels available for ${destination}.` };
                }
                this.logger.error('Hotel search failed', error);
                (0, util_1.handleErrorCatch)(error);
            }
            const offset = (page - 1) * size;
            const paginated = allHotelsInCity.slice(offset, offset + size);
            const paginatedHotelIds = paginated
                .map((h) => h.hotelId)
                .filter((id) => typeof id === 'string' && id.trim().length > 0);
            if (!paginatedHotelIds.length) {
                this.logger.warn('No valid hotel IDs found after filtering.');
                return { hotels: [], total, message: `No valid hotels found in ${destination}` };
            }
            this.logger.debug(`Found ${total} hotels, using ${paginatedHotelIds.length} valid IDs...`);
            let hotels = [];
            try {
                const offersResponse = await this.amadeusClient.get(constants_1.AmadeusEndpoints.HOTEL_OFFERS, {
                    headers: { Authorization: `Bearer ${token}` },
                    params: {
                        hotelIds: paginatedHotelIds.join(','),
                        checkInDate,
                        checkOutDate,
                        adults: guests,
                    },
                });
                hotels = offersResponse.data?.data || [];
                this.logger.debug(`Offers received for ${hotels.length} hotels.`);
            }
            catch (offerError) {
                this.logger.warn('Offer fetch failed. Returning empty result.', offerError?.response?.data || offerError.message);
            }
            if (!hotels.length) {
                const cityName = payload.resolvedCityName || destination;
                this.logger.warn(`No hotels with offers found in ${cityName}`);
                return { hotels: [], total, message: `No hotels with offers available in ${cityName}` };
            }
            const ratingsMap = {};
            try {
                const ratedHotelIds = hotels
                    .slice(0, 20)
                    .map((h) => h.hotel?.hotelId)
                    .filter(Boolean)
                    .join(',');
                if (ratedHotelIds) {
                    const ratingsResponse = await this.amadeusClient.get(constants_1.AmadeusEndpoints.HOTEL_RATINGS, {
                        params: { hotelIds: ratedHotelIds },
                        headers: {
                            Authorization: `Bearer ${token}`,
                            Accept: 'application/json',
                        },
                    });
                    for (const r of ratingsResponse.data?.data || []) {
                        ratingsMap[r.hotelId] = r.overallRating;
                    }
                }
            }
            catch (ratingsError) {
                this.logger.warn('Hotel ratings fetch failed:', ratingsError?.response?.data || ratingsError.message);
            }
            const result = hotels
                .filter((item) => item?.hotel?.hotelId && item?.offers?.[0])
                .map((item) => ({
                id: item.hotel.hotelId,
                name: item.hotel.name,
                city: item.hotel.cityCode,
                country: item.hotel.address?.countryCode || '',
                latitude: item.hotel.latitude || item.hotel.geoCode?.latitude,
                longitude: item.hotel.longitude || item.hotel.geoCode?.longitude,
                price: parseFloat(item.offers?.[0]?.price?.total || '0'),
                currency: item.offers?.[0]?.price?.currency || '',
                rating: ratingsMap[item.hotel.hotelId] || 0,
                amenities: [],
                images: (item.hotel.media || [])
                    .filter((m) => m?.uri)
                    .map((m) => m.uri).slice(0, 5)
            }));
            this.logger.debug(`Mapped ${result.length} final hotel result(s) from offers.`);
            return { hotels: result, total };
        }
        catch (error) {
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getHotelRating(hotelId) {
        this.logger.debug(`[getHotelRating] Requesting rating for hotelId: ${hotelId}`);
        const token = await this.getAccessToken();
        this.logger.debug('[getHotelRating] Access token acquired');
        const headers = {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
        };
        this.logger.debug('[getHotelRating] Sending GET request to /v2/e-reputation/hotel-sentiments with:', {
            params: { hotelIds: hotelId },
            headers,
        });
        try {
            const response = await this.amadeusClient.get('https://test.api.amadeus.com/v2/e-reputation/hotel-sentiments', {
                params: {
                    hotelIds: hotelId,
                },
                headers,
            });
            const result = response.data?.data || [];
            if (!result.length) {
                this.logger.warn(`[getHotelRating] No sentiment data returned for hotelId: ${hotelId}`);
            }
            else {
                this.logger.debug(`[getHotelRating] Sentiment data received for hotelId: ${hotelId}`);
            }
            return result;
        }
        catch (error) {
            this.logger.error('[getHotelRating] Request failed', error?.response?.data || error.message);
            throw error;
        }
    }
    async getCitiesByKeyword(keyword) {
        try {
            const token = await this.getAccessToken();
            const response = await this.amadeusClient.get('https://test.api.amadeus.com/v1/reference-data/locations/cities', {
                params: { keyword, max: 10 },
                headers: { Authorization: `Bearer ${token}` },
            });
            const results = response.data?.data || [];
            const africanResults = results.filter((r) => countries_1.AFRICAN_COUNTRY_CODES.has(r.address?.countryCode));
            if (africanResults.length)
                return africanResults;
            return results;
        }
        catch (error) {
            this.logger.error('City autocomplete failed:', error?.response?.data || error.message);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async getHotelById(hotelId) {
        const token = await this.getAccessToken();
        const response = await this.amadeusClient.get('https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-hotels', {
            params: { hotelIds: hotelId },
            headers: { Authorization: `Bearer ${token}` },
        });
        const hotels = response.data?.data || [];
        return hotels.map((hotel) => ({
            ...hotel,
            images: hotel.media?.map((media) => media.uri) || [],
        }));
    }
    async getHotelOffersById(hotelIds, query) {
        this.logger.debug(`[AmadeusService] getHotelOffersById: ${hotelIds}`);
        try {
            const token = await this.getAccessToken();
            const params = { hotelIds };
            const guest = query.guests?.[0];
            if (guest?.adults)
                params.adults = guest.adults;
            this.logger.debug('[getHotelOffersById] Final Params:', params);
            const response = await this.amadeusClient.get('https://test.api.amadeus.com/v3/shopping/hotel-offers', {
                headers: { Authorization: `Bearer ${token}` },
                params,
            });
            this.logger.debug('[getHotelOffersById] Response Received');
            return response.data;
        }
        catch (error) {
            this.logger.error('[getHotelOffersById] error:', error?.response?.data || error.message);
            return [];
        }
    }
    formatHotelRooms(data) {
        const offers = data?.data?.offers || [];
        const description = data?.data?.hotel?.description?.text || '';
        const roomMap = {};
        for (const offer of offers) {
            const roomType = offer?.room?.typeEstimated?.category || 'Standard';
            const key = roomType + offer?.room?.description?.text;
            if (!roomMap[key]) {
                roomMap[key] = {
                    roomName: roomType,
                    roomDescription: offer?.room?.description?.text || description,
                    bedType: offer?.room?.typeEstimated?.bedType,
                    amenities: offer?.room?.amenities || [],
                    offers: [],
                };
            }
            roomMap[key].offers.push({
                offerId: offer.id,
                price: offer.price,
                cancellationPolicy: offer.policies?.cancellation?.description || 'N/A',
            });
        }
        return Object.values(roomMap);
    }
    async bookHotel(offerId, wrapper, user) {
        const dto = wrapper.data;
        if (!dto || !dto.offerId) {
            throw new common_2.BadRequestException('Missing or invalid booking data: offerId is required.');
        }
        const existing = await this.hotelRepository.findOne({ where: { offerId: dto.offerId } });
        if (existing) {
            this.logger.warn(`[Booking Blocked] Offer already booked: ${dto.offerId}`);
            throw new common_2.BadRequestException('This offer has already been booked.');
        }
        this.logger.debug('Incoming booking DTO:', JSON.stringify(dto, null, 2));
        const updatedOffer = await this.repriceSingleOffer(dto.offerId);
        const payload = {
            data: {
                type: 'hotel-order',
                guests: dto.guests.map(g => ({
                    tid: g.id,
                    title: g.name.title,
                    firstName: g.name.firstName,
                    lastName: g.name.lastName,
                    phone: g.contact.phone,
                    email: g.contact.email,
                })),
                travelAgent: {
                    contact: { email: dto.guests[0]?.contact.email ?? user.email },
                },
                roomAssociations: dto.rooms.map(r => ({
                    guestReferences: r.guestIds.map(id => ({ guestReference: String(id) })),
                    hotelOfferId: dto.offerId,
                })),
                payment: {
                    method: 'CREDIT_CARD',
                    paymentCard: {
                        paymentCardInfo: {
                            vendorCode: dto.payments[0].card.vendorCode,
                            cardNumber: dto.payments[0].card.cardNumber,
                            expiryDate: dto.payments[0].card.expiryDate,
                            holderName: `${dto.guests[0].name.firstName} ${dto.guests[0].name.lastName}`,
                        },
                    },
                },
            },
        };
        this.logger.debug('Booking payload v2:', JSON.stringify(payload, null, 2));
        try {
            const token = await this.getAccessToken();
            const response = await this.amadeusClient.post('https://test.api.amadeus.com/v2/booking/hotel-orders', payload, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            const data = response.data;
            const local = this.hotelRepository.create({
                hotelId: dto.hotelId,
                offerId: dto.offerId,
                name: updatedOffer?.data?.hotel?.name ?? 'Unknown Hotel',
                city: updatedOffer?.data?.hotel?.cityCode ?? 'UNK',
                country: updatedOffer?.data?.hotel?.address?.countryCode ?? 'XX',
                latitude: updatedOffer?.data?.hotel?.latitude ?? 0,
                longitude: updatedOffer?.data?.hotel?.longitude ?? 0,
                bookingReference: data.data?.id ?? dto.offerId,
                userId: user.id,
                status: constants_1.BookingStatus.BOOKED,
                numberOfGuests: dto.guests.length,
                checkInDate: dto.checkInDate,
                checkOutDate: dto.checkOutDate,
                price: updatedOffer?.data?.offer?.price?.total ?? 0,
                currency: updatedOffer?.data?.offer?.price?.currency ?? 'USD',
            });
            const saved = await this.hotelRepository.save(local);
            return { amadeusConfirmation: data, localBooking: saved };
        }
        catch (error) {
            const amadeusError = error?.response?.data || error.message;
            this.logger.error('Hotel booking failed', amadeusError);
            const existsAgain = await this.hotelRepository.findOne({ where: { offerId: dto.offerId } });
            if (existsAgain) {
                throw new common_2.BadRequestException('This offer has already been booked.');
            }
            const fakeBookingRef = `DEMO-${Date.now()}`;
            const invoice = this.generateInvoice({ id: Number(user.id), email: user.email, firstName: user.firstName, lastName: user.lastName }, fakeBookingRef, dto.offerId, dto.hotelId);
            const fallback = this.hotelRepository.create({
                hotelId: dto.hotelId || 'UNKNOWN',
                offerId: dto.offerId,
                name: updatedOffer?.data?.hotel?.name ?? 'Demo Hotel',
                city: updatedOffer?.data?.hotel?.cityCode ?? 'Demo City',
                country: updatedOffer?.data?.hotel?.address?.countryCode ?? 'XX',
                latitude: updatedOffer?.data?.hotel?.latitude ?? 0,
                longitude: updatedOffer?.data?.hotel?.longitude ?? 0,
                price: 0,
                currency: 'USD',
                bookingReference: fakeBookingRef,
                userId: user.id,
                status: constants_1.BookingStatus.BOOKED,
                numberOfGuests: dto.guests.length,
                checkInDate: dto.checkInDate,
                checkOutDate: dto.checkOutDate,
            });
            const saved = await this.hotelRepository.save(fallback);
            return {
                amadeusConfirmation: { message: 'Simulated booking success', error: amadeusError },
                localBooking: saved,
                invoice,
            };
        }
    }
    async getHotelsByCityCode(cityCode) {
        const token = await this.getAccessToken();
        const response = await this.amadeusClient.get('/v1/reference-data/locations/hotels/by-city', {
            headers: { Authorization: `Bearer ${token}` },
            params: {
                cityCode,
                radius: 20,
                radiusUnit: 'KM',
                hotelSource: 'ALL',
            },
        });
        this.logger.debug(`Found ${response.data?.data?.length} hotels in ${cityCode}`);
        return response.data?.data || [];
    }
    async repriceSingleOffer(offerId) {
        const token = await this.getAccessToken();
        try {
            const response = await this.amadeusClient.get(`https://test.api.amadeus.com/v3/shopping/hotel-offers/${offerId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            this.logger.debug(`[repriceSingleOffer] Offer ${offerId} repriced.`);
            return response.data;
        }
        catch (error) {
            this.logger.error('[repriceSingleOffer] failed', error?.response?.data || error.message);
            (0, util_1.handleErrorCatch)(error);
        }
    }
    async bulkRepriceOffers(offerIds) {
        const token = await this.getAccessToken();
        try {
            const response = await this.amadeusClient.post('https://test.api.amadeus.com/v3/shopping/hotel-offers/pricing', {
                data: offerIds.map((id) => ({ id })),
            }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            this.logger.debug(`[bulkRepriceOffers] ${offerIds.length} offer(s) repriced.`);
            return response.data?.data || [];
        }
        catch (error) {
            this.logger.error('[bulkRepriceOffers] failed', error?.response?.data || error.message);
            (0, util_1.handleErrorCatch)(error);
        }
    }
};
exports.AmadeusService = AmadeusService;
exports.AmadeusService = AmadeusService = AmadeusService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('AMADEUS_CLIENT')),
    __metadata("design:paramtypes", [Function, hotels_repository_1.HotelRepository])
], AmadeusService);
//# sourceMappingURL=amadeus.service.js.map