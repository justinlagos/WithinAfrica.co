import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { BaseService } from 'src/libs/core/base/base.service';
import { BaseResponse } from 'src/libs/core/base/base.response';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { FlightSearchRepository } from '../repository/flight-search.repository';
import { FlightBookingRepository } from '../repository/flight-booking.repository';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { FlightViewDto } from '../dto/flightView.dto';
import { LCC_AIRLINE_CODES } from 'src/libs/common/constants/constants';
import { FlightBookingDto, PassengerDto } from '../dto/tr_flight-booking.dto';
import { FlightSearch } from '../entity/tr_flight-search.entity';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { AirportService } from '../serice/airport.service';
import { PaginatedResponse } from 'src/libs/core/base/base.paginated';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { v4 as uuidv4 } from 'uuid';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class FlightService implements BaseService<FlightBooking> {
    private readonly sleepMode = true;

  constructor(
    private readonly searchRepo: FlightSearchRepository,
    private readonly bookingRepo: FlightBookingRepository,
    private readonly airportService: AirportService,
    private readonly http: HttpService,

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


  async findByIdForUser(
  id: string,
  userId: string,
): Promise<FlightBooking> {
  const booking = await this.findById(id);  // calls the original one-arg method
  if (booking.userId !== userId) {
    throw new NotFoundException('Booking not found');
  }
  return booking;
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

  async getFlight(dto: GetFlightDto): Promise<FlightOfferDto[]> {
    if (this.sleepMode) {
    // 1) Build your fully‐hardcoded mock—any keys you want
    const mockOffer = {
      flightId:            'MOCK123456',
      flightCode:          'AA100',
      origin:              'LOS',
      destination:         'JFK',
      departureDate:       dto.departureDate,
      returnDate:          dto.returnDate || null,
      price:               500.00,
      currency:            'USD',
      airline:             'American Airlines',
      airlineFlightCode:   'AA100',
      duration:            '8h 15m',
      stops:               1,
      cabinClass:         'Economy',
      passengers:          1,
      fareSourceCode:      'DUMMY-FARE-SRC',
      sessionId:           'mock-session-0001',
      baggage: {
        cabin: '7kg',
        checkIn: '23kg',
      },
      availableSeats: 4,
      // —and any other “extra” keys you like:
      mockSpecialNote: 'This is totally made up!',
    };

    // 2) Cast it to FlightOfferDto
    return [ mockOffer as unknown as FlightOfferDto ];
  }

    try {
      // 1) Normalize class value
      const normalizedClass =
        dto.travelClass?.charAt(0).toUpperCase() +
        dto.travelClass?.slice(1).toLowerCase() || 'Economy';

      // 2) Build Travex payload
      const travexReq = {
        user_id: 'withinafrica_testAPI',
        user_password: 'withinafricaTest@2025',
        access: 'Test',
        ip_address: '192.168.228.120',
        requiredCurrency: 'NGN',
        journeyType: dto.journeyType,
        OriginDestinationInfo: [
          {
            departureDate: dto.departureDate,
            airportOriginCode: dto.from,
            airportDestinationCode: dto.to,
          },
        ],
        class: normalizedClass,
        adults: dto.adults || 1,
        childs: dto.children || 0,
        infants: dto.infants || 0,
      };

      // 3) Call Travex API
      const response = (await firstValueFrom(
        this.http.post(
          'https://travelnext.works/api/aeroVE5/availability',
          travexReq,
        ),
      )) as import('axios').AxiosResponse<any>;

      // 4) Extract itineraries
      const fareItins: any[] | undefined = response.data
        ?.AirSearchResponse
        ?.AirSearchResult
        ?.FareItineraries;

      if (!Array.isArray(fareItins)) {
        throw new BadRequestException(
          'No available flights returned by Travex',
        );
      }

     
      // 5) Map each itinerary to FlightOfferDto with enrichment
      const offers: FlightOfferDto[] = fareItins.map((fit) => {
        const fareInfo = fit.FareItinerary
          .AirItineraryFareInfo
          .ItinTotalFares
          .TotalFare;
        const seg = fit.FareItinerary
          .OriginDestinationOptions[0]
          .OriginDestinationOption[0]
          .FlightSegment;
    //Retrieve fareSouceCode 
    const fareInfoNode = fit.FareItinerary
    .AirItineraryFareInfo;
    const fareSourceCode = fareInfoNode.FareSourceCode;

  //Retrieve session ID from the AirSearchResponse response array
  const sessionId = response.data.AirSearchResponse.session_id;

  console.log(fareInfo);
        // Extract IATA codes
        const originCode = seg.DepartureAirport?.LocationCode || dto.from;
        const destCode = seg.ArrivalAirport?.LocationCode || dto.to;
        

        // Lookup full airport info
        const [origin] = this.airportService.search(originCode);
        const [destination] = this.airportService.search(destCode);

        return {
          flightNumber: seg.FlightNumber,
          price: Number(fareInfo.Amount),
          duration: seg.JourneyDuration,
          departureTime: seg.DepartureDateTime,
          arrivalTime: seg.ArrivalDateTime,
          airlineName: seg.OperatingAirline.Name,
          airlineCode: seg.OperatingAirline.Code,
          flightOrigin: originCode,
          flightDestination: destCode,
          originName: origin?.name,
          destinationName: destination?.name,
          sessionId,                 
          fareSourceCode, 
        };
      });

      return offers;
    } catch (err) {
      handleErrorCatch(err);
    }
  }


async saveBooking(dto: FlightBookingDto   , userId: string,
): Promise<BaseResponse<any>> {
 if (this.sleepMode) {
    // 1. Validate passengerDetails
    if (!dto.passengerDetails || dto.passengerDetails.length === 0) {
      throw new BadRequestException('At least one passenger must be provided in passengerDetails');
    }

    const primary = dto.passengerDetails[0];

    if (!primary.firstName || !primary.lastName || !primary.email || !primary.phone) {
      throw new BadRequestException(
        ' passenger must include firstName, lastName, email, and phone'
      );
    }

    // 2. Generate 12-character alphanumeric booking reference
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const booking_ref = Array.from({ length: 12 }, () =>
      chars.charAt(Math.floor(Math.random() * chars.length))
    ).join('');

    // 3. Prepare booking entity
    const dummyBooking: Partial<FlightBooking> = {
      bookingReference: booking_ref,
      userId,
      firstName: primary.firstName,
      lastName: primary.lastName,
      email: primary.email,
      phone: primary.phone,
      flightDetails: {
        sessionId: dto.flightSessionId,
        fareSourceCode: dto.fareSourceCode,
        passengers: dto.passengerDetails,
      },
      search: dto.flightId ? ({ id: dto.flightId } as FlightSearch) : undefined,
    };

    // 4. Save to DB
    const saved = await this.bookingRepo.save(dummyBooking as FlightBooking);
    return BaseResponse.successResponse(saved, 'Dummy booking saved (sleep mode)');
  }
    try {
      // Book flight
      const bookingPayload = this.buildBookingPayload(dto);
      const bookingRes = (
        await firstValueFrom(
          this.http.post(
            'https://travelnext.works/api/aeroVE5/booking',
            bookingPayload
          )
        )
      ).data;

      // Handle Travex body‑level errors
      if (bookingRes?.Errors) {
        return BaseResponse.errorResponse(
          bookingRes.Errors.ErrorMessage,
          bookingRes.Errors
        );
      }

      // Determine LCC vs Non‑LCC by airlineCode in DTO 
      const isLcc = LCC_AIRLINE_CODES.includes(dto.airlineCode);

      //  If Non‑LCC, call ticket_order immediately 
      let ticketRes: any = null;
      if (!isLcc) {
        const ticketPayload = {
          user_id:       'withinafrica_testAPI',
          user_password: 'withinafricaTest@2025',
          access:        'Test',
          ip_address:    '102.88.109.54',
          UniqueID:      bookingRes.UniqueID
        };

        ticketRes = (
          await firstValueFrom(
            this.http.post(
              'https://travelnext.works/api/aeroVE5/ticket_order',
              ticketPayload
            )
          )
        ).data;

        // Check ticket_order for Errors 
        if (ticketRes?.Errors) {
          return BaseResponse.errorResponse(
            ticketRes.Errors.ErrorMessage,
            ticketRes.Errors
          );
        }
      }

      // Return merged result
      return BaseResponse.successResponse(
        {
          booking: bookingRes,
          ticket: isLcc ? null : ticketRes,
          flow: isLcc ? 'LCC' : 'Non-LCC',
        },
        'Flight booked successfully'
      );
    } catch (err) {
      handleErrorCatch(err);
    }
  }

  //Helper to map  DTO into Travex’s booking payload
 private buildBookingPayload(dto: FlightBookingDto): any {
  const { flightSessionId, fareSourceCode, passengerDetails, bookingReference } = dto;

  // 1) Group passengers by type
  const adults  = passengerDetails.filter(p => p.passengerType === 'adult');
  const children= passengerDetails.filter(p => p.passengerType === 'child');
  const infants = passengerDetails.filter(p => p.passengerType === 'infant');

  // 2) Helper to pluck a key into an array of strings
  const pluck = (group: PassengerDto[], key: keyof PassengerDto) =>
    group.map(p => String(p[key]));

  // 3) Build the Travex payload
  return {
    flightBookingInfo: {
      flight_session_id:   flightSessionId,
      fare_source_code:    fareSourceCode,
      IsPassportMandatory: 'false',
      fareType:            'Public',
      areaCode:            '080',
      countryCode:         '234',
    },
    paxInfo: {
      clientRef:     bookingReference,
      postCode:      '100001',
      customerEmail: adults[0]?.email,
      customerPhone: adults[0]?.phone,
      bookingNote:   'Booking via WithinAfrica',
      paxDetails: [
        {
          // Adult parallel arrays
          adult: {
            title:                pluck(adults, 'title'),
            firstName:            pluck(adults, 'fullName').map(n => n.split(' ')[0]),
            lastName:             pluck(adults, 'fullName').map(n => n.split(' ').slice(1).join(' ')),
            dob:                  pluck(adults, 'dateOfBirth'),
            nationality:          pluck(adults, 'nationality'),
            passportNo:           pluck(adults, 'passportNumber'),
            passportIssueCountry: pluck(adults, 'passportIssueCountry'),
            passportExpiryDate:   pluck(adults, 'passportExpiryDate'),
            ExtraServiceOutbound: [], 
            ExtraServiceInbound:  [],
          },

          // Child using same schema if child exists
          child: children.length
            ? {
                title:                pluck(children, 'title'),
                firstName:            pluck(children, 'fullName').map(n => n.split(' ')[0]),
                lastName:             pluck(children, 'fullName').map(n => n.split(' ').slice(1).join(' ')),
                dob:                  pluck(children, 'dateOfBirth'),
                nationality:          pluck(children, 'nationality'),
                passportNo:           pluck(children, 'passportNumber'),
                passportIssueCountry: pluck(children, 'passportIssueCountry'),
                passportExpiryDate:   pluck(children, 'passportExpiryDate'),
                ExtraServiceOutbound: [],
                ExtraServiceInbound:  [],
              }
            : undefined,

          // Infant if infant exist
          infant: infants.length
            ? {
                title:                pluck(infants, 'title'),
                firstName:            pluck(infants, 'fullName').map(n => n.split(' ')[0]),
                lastName:             pluck(infants, 'fullName').map(n => n.split(' ').slice(1).join(' ')),
                dob:                  pluck(infants, 'dateOfBirth'),
                nationality:          pluck(infants, 'nationality'),
                passportNo:           pluck(infants, 'passportNumber'),
                passportIssueCountry: pluck(infants, 'passportIssueCountry'),
                passportExpiryDate:   pluck(infants, 'passportExpiryDate'),
              }
            : undefined,
        },
      ],
    },
  };
}


 async viewBookingDetails(dto: FlightViewDto): Promise<BaseResponse<any>> {
    try {
      // 1) Validate that UniqueID is present
      if (!dto.uniqueId) {
        throw new NotFoundException('Booking UniqueID is required');
      }

      // 2) Build Travex payload
      const payload = {
        user_id:       dto.user_id,
        user_password: dto.user_password,
        access:        'Test',
        ip_address:    '102.88.109.54',
        UniqueID:      dto.uniqueId,
      };

      // 3) Call Travex trip_details endpoint
      const response = await firstValueFrom(
        this.http.post(
          'https://travelnext.works/api/aeroVE5/trip_details',
          payload
        )
      );

      const data = response.data;

      
      if (data?.Errors) {
        return BaseResponse.errorResponse(
          data.Errors.ErrorMessage,
          data.Errors
        );
      }

      // 5) Return the full trip details
      return BaseResponse.successResponse(data, 'Trip details retrieved');
    } catch (err) {
      handleErrorCatch(err);
    }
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
}
