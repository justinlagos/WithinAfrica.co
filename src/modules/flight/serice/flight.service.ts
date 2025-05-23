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

@Injectable()
export class FlightService implements BaseService<FlightBooking> {
    private readonly sleepMode = false;

  constructor(
    private readonly bookingRepo: FlightBookingRepository,
    private readonly amadeusService: AmadeusService,
    private readonly offerRepo: FlightOfferRepository,
  ) {}

 async create(entity: FlightBooking): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.save(entity);
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findAll(): Promise<FlightBooking[]> {
    try {
      return await this.bookingRepo.findAll();
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  async findById(id: string ,
  ): Promise<FlightBooking> {
    try {
      return await this.bookingRepo.findById(id);
    } catch (err) {
      handleErrorCatch(err);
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
      handleErrorCatch(err);
    }
  }



  async getFlight(dto: GetFlightDto):  Promise<{
  data: FlightOfferDto[];
  pagination: { total: number; page: number; size: number };
}> {
  Logger.debug('Searching flights via Amadeus', { dto });
  try {
    const offers = await this.amadeusService.getFlightOffers(dto);
    Logger.debug('Received flight offers', { count: offers.length });
const page = dto.page || 1;
    const size = dto.size || 10;
    const start = (page - 1) * size;
    const end = start + size;

    const paginated = offers.slice(start, end);
return {
      data: paginated,
      pagination: {
        total: offers.length,
        page,
        size,
      },
    };
  } catch (err) {
    Logger.error('Amadeus API error', {
      status: err.response?.status,
      data: err.response?.data,
      message: err.message,
      stack: err.stack,
    });

    // Rethrow Nest HttpExceptions
    if (err instanceof HttpException) {
      throw err;
    }

    // Map 400/404 from Axios into Nest exceptions:
    if (err.response?.status === 400) {
      throw new BadRequestException(err.response.data || err.message);
    }
    if (err.response?.status === 404) {
      throw new NotFoundException('No flights found');
    }

    // For any other error, include the original message in the 500
    throw new InternalServerErrorException(err.message);
  }
}


  async selectFlight(payload: SelectFlightDto): Promise<{ }> {
    const { search, selectedOffer } = payload;

   console.log("Search" ,  search);

    // Validate search
    if (!search?.from || !search?.to || !search?.departureDate ) {
      throw new BadRequestException('Incomplete search parameters.');
    }

    // Validate selected offer
    if (!selectedOffer) {
      throw new BadRequestException('Incomplete flight offer selection.');
    }
    // TODO: implement persistence
    // Return confirmation
    return {
      payload,
    };
  }


 async findAllBookings(
  query: PaginatedQuery,
  userId: string,
): Promise<{ data: FlightBooking[]; pagination: { total: number; page: number; size: number } }> {
  try {
      return await this.bookingRepo.findPaginated(query, { where: { userId } });
  } catch (err) {
    handleErrorCatch(err);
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
      handleErrorCatch(err);
    }
  }






  async saveBooking(dto: FlightBookingDto, userId: string): Promise<BaseResponse<any>> {
    // 1) Ensure sessionId & offerId exist
    if (!dto.searchSessionId || !dto.offerId) {
      throw new BadRequestException('searchSessionId and offerId are required.');
    }

    // 2) Load the raw offer from your DB
    const offerEntity = await this.offerRepo.findOne({
      where: {
        searchSessionId: dto.searchSessionId,
        offerId: dto.offerId,
      },
    });
    if (!offerEntity) {
      throw new NotFoundException('Selected flight no longer available; please search again.');
    }

    // 3) Fetch Amadeus token
    const token = await this.amadeusService.fetchToken();

    // 4) Re-price the offer
    const pricedOffer = await this.amadeusService.priceFlightOffer(offerEntity.rawOffer, token);

    // 5) Book the flight
    const bookingConfirmation = await this.amadeusService.bookFlightOrder(
      pricedOffer,
      dto,
      token,
    );

      const bookingReference = uuidv4();

  // Build a full entity object
  const bookingToSave: Partial<FlightBooking> = {
    bookingReference,
    userId,
    firstName: dto.passengerDetails[0].firstName,
    lastName:  dto.passengerDetails[0].lastName,
    email:     dto.passengerDetails[0].email,
    phone:     dto.passengerDetails[0].phone,

    passengerDetails: dto.passengerDetails,
    travelAddOns:     dto.travelAddOns,
    seatSelection:    dto.seatSelection,
    extraOptions:     dto.extraOptions,

    flightDetails:    bookingConfirmation,

  };

  const saved = await this.bookingRepo.save(bookingToSave as FlightBooking);
  console.log('Booking saved:', saved);

  return BaseResponse.successResponse(
    saved,
    'Flight booked successfully via Amadeus',
  );
  }


  async findByIdForUser(id: string, userId: string): Promise<FlightBooking> {
    const booking = await this.findById(id); 
    if (booking.userId !== userId) {
      throw new NotFoundException(`Booking ${id} not found for this user`);
    }
    return booking;
  }



async getBookingWithDetails(
  bookingId: string,
  userId: string,
): Promise<{
  flightDetails: FlightOfferDto;
  passengerDetails: PassengerDto[];
  travelAddOns: TravelAddOnsDto;
  seatSelection: SeatSelectionDto;
  extraOptions: ExtraOptionsDto;
}> {
  const booking = await this.findByIdForUser(bookingId, userId);

  const { sessionId, offerId } = booking.flightDetails;

  const offerEntity = await this.offerRepo.findOne({
    where: { searchSessionId: sessionId, offerId },
  });
  if (!offerEntity) {
    throw new NotFoundException(
      'Original flight offer not found; please search again.',
    );
  }

  const raw = offerEntity.rawOffer;
  const flightDetails = this.amadeusService.mapRawOfferToDto(raw);

  const {
    passengerDetails,
    travelAddOns,
    seatSelection,
    extraOptions,
  } = booking;

  return { flightDetails, passengerDetails, travelAddOns, seatSelection, extraOptions };
}
}
