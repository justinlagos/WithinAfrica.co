import { Injectable, BadRequestException, NotFoundException ,InternalServerErrorException ,HttpException ,Logger } from '@nestjs/common';
import { BaseService } from 'src/libs/core/base/base.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightSearchRepository } from '../repository/flight-search.repository';
import { FlightBookingRepository } from '../repository/flight-booking.repository';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { SelectFlightDto } from '../dto/selectFlight.dto';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { AirportService } from '../serice/airport.service';
import { AmadeusService } from '../providers/amadeusService';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { v4 as uuidv4 } from 'uuid';
import { HttpService } from '@nestjs/axios';
import { FlightOfferRepository } from '../repository/flightOffer.repo';
import { FlightBookingDto } from '../dto/flight-booking.dto';
import { PassengerDto } from '../dto/passenger.dto';
import { TravelAddOnsDto } from '../dto/travel-addOns.dto';
import { SeatSelectionDto } from '../dto/seat-selection.dto';
import { ExtraOptionsDto } from '../dto/extra-options.dto';
import { firstValueFrom, lastValueFrom, map } from 'rxjs';
import { FlightOfferEntity } from '../entity/flightOffer.entity';

@Injectable()
export class FlightService implements BaseService<FlightBooking> {
    private readonly sleepMode = false;

  constructor(
    private readonly bookingRepo: FlightBookingRepository,
    private readonly amadeusService: AmadeusService,
    private readonly offerRepo: FlightOfferRepository,
        private readonly http: HttpService,

  ) {}

 async create(entity: FlightBooking): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.save(entity);
    } catch (err) {
     return handleErrorCatch(err);
    }
  }

  async findAll(): Promise<FlightBooking[]> {
    try {
      return await this.bookingRepo.findAll();
    } catch (err) {
     return handleErrorCatch(err);
    }
  }

  async findById(id: string ,
  ): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.findById(id);
    } catch (err) {
     return handleErrorCatch(err);
    }
  }




  async update(id: string, entity: Partial<FlightBooking>): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.findOneAndUpdate({ id }, entity);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.bookingRepo.delete({ id });
    } catch (err) {
     return handleErrorCatch(err);
    }
  }



 async getFlight(dto: GetFlightDto): Promise<{ data: FlightOfferDto[]; pagination: { total: number; page: number; size: number } }> {
    Logger.debug('Searching flights via Amadeus', { dto });
    try {
      const offers = await this.amadeusService.getFlightOffers(dto);
      Logger.debug('Received flight offers', { count: offers.length });
      const page = dto.page || 1;
      const size = dto.size || 10;
      const start = (page - 1) * size;
      const end = start + size;
      const paginated = offers.slice(start, end);
      return { data: paginated, pagination: { total: offers.length, page, size } };
    } catch (err) {
      Logger.error('Amadeus API error', err);
      if (err instanceof HttpException) throw err;
      if (err.response?.status === 400) throw new BadRequestException(err.response.data || err.message);
      if (err.response?.status === 404) throw new NotFoundException('No flights found');
      throw new InternalServerErrorException(err.message);
    }
  }

async selectFlight(payload: SelectFlightDto): Promise<any> {
  try {
    const { sessionId, offerId } = payload;
    if (!sessionId || !offerId) {
      throw new BadRequestException('sessionId and offerId are required.');
    }

    const offers = await this.offerRepo.findBySearchSessionId(sessionId);
    if (!offers.length) {
      throw new NotFoundException('No flight offers found for this session. Please search again.');
    }

    const found = offers.find(o => o.offerId === offerId);
    if (!found) {
      throw new BadRequestException('Selected offer not found in this session.');
    }

    const rawOffer      = found.rawOffer;
    const locationsDict = found.locations;   
    const carriersDict  = found.carriers;
    const sid           = found.searchSessionId;

    const dto = this.amadeusService.mapRawOfferToDto(
      rawOffer,
      sid,
      locationsDict,
      carriersDict
    );

    return dto ;
  } catch (err) {
    return handleErrorCatch(err);
  }
}


 async findAllBookings(
  query: PaginatedQuery,
  userId: string,
): Promise<{ data: FlightBooking[]; pagination: { total: number; page: number; size: number } }> {
  try {
      return await this.bookingRepo.findPaginated(query, { where: { userId } });
  } catch (err) {
   return handleErrorCatch(err);
  }
}

  async findByBookingReference(reference: string,
        userId: string,

  ): Promise<FlightBooking> {
    try {
      const booking = await this.bookingRepo.findByBookingReference(reference);
      if (!booking || booking.userId !== userId) {
        throw new NotFoundException('Booking not found');
      }
      return booking;
    } catch (err) {
     return handleErrorCatch(err);
    }
  }






 async saveBooking(dto: FlightBookingDto, userId: string): Promise<any> {
    try {
      if (!dto.searchSessionId || !dto.offerId) {
        throw new BadRequestException('searchSessionId and offerId are required.');
      }
    const offerEntity = await this.offerRepo.findOne({
      where: {
        searchSessionId: dto.searchSessionId,
        offerId:         dto.offerId,
      },
    });
    if (!offerEntity) {
      throw new NotFoundException('Selected flight no longer available; please search again.');
    }
      const token = await this.amadeusService.fetchToken();
      const pricedOffer = await this.amadeusService.priceFlightOffer(offerEntity.rawOffer, token);
      const bookingConfirmation = await this.amadeusService.bookFlightOrder(pricedOffer, dto, token);
      const bookingReference = uuidv4();
      const firstOffer = bookingConfirmation.flightOffers?.[0];
      const firstLeg = firstOffer.itineraries?.[0]?.segments?.[0];
      const bookingToSave: Partial<FlightBooking> = {
        sessionId: dto.searchSessionId,
        offerId:   dto.offerId,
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
      const saved = await this.bookingRepo.save(bookingToSave as FlightBooking);
      return saved ;
    } catch (err) {
      return handleErrorCatch(err);
    }
  }


   async findByIdForUser(id: string, userId: string): Promise<FlightBooking> {
    try {
      const booking = await this.bookingRepo.findById(id);
      if (booking.userId !== userId) {
        throw new NotFoundException(`Booking ${id} not found for this user`);
      }
      return booking;
    } catch (err) {
      return handleErrorCatch(err);
    }
  }




async getBookingWithDetails(bookingId: string, userId: string) {
  try {
    const booking = await this.findByIdForUser(bookingId, userId);

    const { sessionId, offerId } = booking;

    const offerEntity = await this.offerRepo.findOne({
      where: { searchSessionId: sessionId, offerId },
    });
    if (!offerEntity) {
      throw new NotFoundException('Original flight offer not found; please search again.');
    }

    const flightDetails = this.amadeusService.mapRawOfferToDto(
      offerEntity.rawOffer,
      sessionId,
      offerEntity.locations,
      offerEntity.carriers,
    );

    const { passengerDetails, travelAddOns, seatSelection, extraOptions } = booking;
    return { flightDetails, passengerDetails, travelAddOns, seatSelection, extraOptions };
  } catch (err) {
    return handleErrorCatch(err);
  }
}



 
  async getRawOfferBySessionAndId(sessionId: string, offerId: string): Promise<any> {
    try {
      const offerEntity = await this.offerRepo.findOne({ where: { searchSessionId: sessionId, offerId } });
      if (!offerEntity) throw new NotFoundException(`Offer with ID ${offerId} in session ${sessionId} not found`);
      return offerEntity.rawOffer;
    } catch (err) {
      return handleErrorCatch(err);
    }
  }


async getSeatMap(sessionId: string, offerId: string) {
    try {
      const rawOffer = await this.offerRepo.findOne({ where: { searchSessionId: sessionId, offerId } });
      if (!rawOffer) throw new NotFoundException('Flight offer not found');
      const seatMapRequestPayload = { data: [rawOffer.rawOffer] };
      const token = await this.amadeusService.fetchToken();
      const response = await lastValueFrom(this.http.post(
        'https://test.api.amadeus.com/v1/shopping/seatmaps',
        seatMapRequestPayload,
        { headers: { Authorization: `Bearer ${token}` } }
      ));
      return response.data;
    } catch (err) {
      if (err.response) {
        return handleErrorCatch(err);
      }
      return handleErrorCatch(err);
    }
  }
}
