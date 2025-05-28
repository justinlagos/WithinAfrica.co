import { Injectable,Logger, NotFoundException ,BadRequestException, HttpException, InternalServerErrorException} from '@nestjs/common';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { FlightOfferRepository } from '../repository/flightOffer.repo';
import { v4 as uuidv4 } from 'uuid';
import { FlightBookingDto } from '../dto/flight-booking.dto';


@Injectable()
export class AmadeusService {
    private logger: Logger;
  
  constructor(
    private readonly http: HttpService,
      private readonly offerRepo: FlightOfferRepository,

  ) {this.logger = new Logger(AmadeusService.name);
}

  public async fetchToken(): Promise<string> {
    const res = await firstValueFrom(
      this.http.post(
        'https://test.api.amadeus.com/v1/security/oauth2/token',
        new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: process.env.AMADEUS_CLIENT_ID,
          client_secret: process.env.AMADEUS_CLIENT_SECRET,
        }).toString(),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
      )
    );
    return res.data.access_token;
  }

  async getFlightOffers(dto: GetFlightDto): Promise<FlightOfferDto[]> {
     const jt = dto.journeyType?.toLowerCase();
    if (jt == 'roundtrip' && !dto.returnDate) {
      throw new BadRequestException(
        'Return date is required for round-trip journeys.'
      );
    }
    // 1) Get OAuth token
    const token = await this.fetchToken();
    // 2) Fetch flight offers
    const res = await firstValueFrom(
      this.http.get('https://test.api.amadeus.com/v2/shopping/flight-offers', {
        params: {
          originLocationCode: dto.from,
          destinationLocationCode: dto.to,
          departureDate: dto.departureDate,
          returnDate: dto.returnDate,
          adults: dto.adults ,
          travelClass: dto.travelClass?.toUpperCase(),
          nonStop: dto.nonStop || false,
          currencyCode: dto.currency ,
        },
        headers: { Authorization: `Bearer ${token}` },
      })
    );
//Create Session Id , Extract raw data and offer Id from amadeus before Formatting response . 
    const flightOffers = res.data.data as any[];
       // If no flight is found then,,,,,No results
    if (!Array.isArray(flightOffers) || flightOffers.length === 0) {
      throw new NotFoundException('No flights were found for the given search.');
    }
  const searchSessionId = uuidv4();
     const dictionaries = res.data.dictionaries || {};
    const locations = dictionaries.locations || {};
    const carriers = dictionaries.carriers || {};
  const rawInserts = flightOffers.map(o => ({
   searchSessionId,
    offerId:   o.id,
    rawOffer:  o,
    locations,
    carriers,
  }));
      await this.offerRepo.saveMany(rawInserts);

    // 4) Map to FlightOfferDto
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
        fareSourceCode:
          offer.pricingOptions?.fareType?.[0] ||
          offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.fareBasis,
      } as FlightOfferDto;
    });
  }



 async priceFlightOffer(rawOffer: any, token: string): Promise<any> {
    const payload = {
      data: {
        type: 'flight-offers-pricing',
        flightOffers: [rawOffer],
      },
    };

    // 1) Log the outgoing request
    this.logger.debug('Pricing flight offer: sending request to Amadeus', {
      endpoint: '/v1/shopping/flight-offers/pricing',
      payload,
    });

    try {
      const start = Date.now();
      const res = await firstValueFrom(
        this.http.post(
          'https://test.api.amadeus.com/v1/shopping/flight-offers/pricing',
          payload,
          { headers: { Authorization: `Bearer ${token}` } },
        )
      );
      const duration = Date.now() - start;

      // 2) Log the incoming response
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
        throw new BadRequestException('Failed to price selected flight.');
      }

      return priced;
    } catch (err: any) {
      this.logger.error('Error pricing flight offer with Amadeus', {
        message: err.message,
        status: err.response?.status,
        responseData: err.response?.data,
        stack: err.stack,
      });

      throw new BadRequestException(
        err.response?.data?.errors || err.message || 'Failed to price flight offer.'
      );
    }
  }

 async bookFlightOrder(
    pricedOffer: any,
    dto: FlightBookingDto,
    token: string,
  ): Promise<any> {
    // Build travelers and payload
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
        issuanceCountry :p.passportIssueCountry,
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
console.log("TRAVUUUUUU" , travelers);
    // 1) Log outgoing booking request
    this.logger.debug('Booking flight order: sending request to Amadeus', {
      endpoint: '/v1/booking/flight-orders',
      payload,
    });

    try {
      const start = Date.now();
      const res = await firstValueFrom(
        this.http.post(
          'https://test.api.amadeus.com/v1/booking/flight-orders',
          payload,
          { headers: { Authorization: `Bearer ${token}` } },
        )
      );
      const duration = Date.now() - start;

      // 2) Log incoming booking response
      this.logger.debug('Received booking response from Amadeus', {
        status: res.status,
        durationMs: duration,
        dataSnippet: JSON.stringify(res.data).slice(0, 500) + '…',
      });

      if (!res.data?.data) {
        this.logger.error('Amadeus returned no booking data', { fullResponse: res.data });
        throw new BadRequestException('Amadeus booking failed.');
      }

      return res.data.data;
    } catch (err: any) {
      // 3) Log any errors
      this.logger.error('Error booking flight order with Amadeus', {
        message: err.message,
        status: err.response?.status,
        responseData: err.response?.data,
        stack: err.stack,
      });

      throw new BadRequestException(
        err.response?.data || err.message || 'Failed to book flight order.'
      );
    }
  }







public mapRawOfferToDto(
  raw: any,
  sessionId: string,
  locationsDict: Record<
    string,
    { cityCode?: string; countryCode?: string }
  >,
  carriersDict: Record<string, string>
): FlightOfferDto {
  // Pull out the first itinerary + segment
  const itin = raw.itineraries[0];
  const seg  = itin.segments[0];

  // Price object
  const price = raw.price;

  // Codes for lookups
  const originCode = seg.departure.iataCode;
  const destCode   = seg.arrival.iataCode;

  // Build readable names, falling back to the IATA code
  const originInfo = locationsDict[originCode] || {};
  const destInfo   = locationsDict[destCode]   || {};
  const originName = originInfo.cityCode
    ? `${originInfo.cityCode}, ${originInfo.countryCode}`
    : originCode;
  const destinationName = destInfo.cityCode
    ? `${destInfo.cityCode}, ${destInfo.countryCode}`
    : destCode;

  // Figure out the airline
  const airlineCode = seg.operating?.carrierCode || seg.carrierCode;
  const airlineName = carriersDict[airlineCode] || airlineCode;

  // Fare‐basis / source code
  const fareSourceCode =
    raw.pricingOptions?.fareType?.[0] ||
    raw.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.fareBasis;

  return {
    sessionId,           // YOUR search UUID
    offerId: raw.id,     // Amadeus offer ID
    flightNumber: `${seg.carrierCode}${seg.number}`,
    airlineCode,
    airlineName,
    flightOrigin: originCode,
    flightDestination: destCode,
    originName,
    destinationName,
    departureTime: seg.departure.at,
    arrivalTime:   seg.arrival.at,
    duration:      itin.duration,
    price:         Number(price.total),
    currency:      price.currency,
    availableSeats: raw.numberOfBookableSeats,
    fareSourceCode,
  } as FlightOfferDto;
}


  /** Helper to turn Amadeus’s locations dict into a map of “IATA → ‘CITY, CC’” */
  private extractLocations(locDict: Record<string, { cityCode: string; countryCode: string }>): Record<string,string> {
    const out: Record<string,string> = {};
    for (const [iata, info] of Object.entries(locDict)) {
      out[iata] = info.cityCode
        ? `${info.cityCode}, ${info.countryCode}`
        : iata;
    }
    return out;
  }

  /** Helper to turn Amadeus’s carriers dict into a map of “CODE → Airline Name” */
  private extractCarriers(carDict: Record<string,string>): Record<string,string> {
    return { ...carDict };
  }


    async getSeatMap(flightOrderId: string, token: string): Promise<any> {
    try {
      const res = await firstValueFrom(
        this.http.get(
          `https://test.api.amadeus.com/v1/booking/flight-orders/${flightOrderId}/seatmap`,
          { headers: { Authorization: `Bearer ${token}` } }
        )
      );
      if (!res.data) {
        throw new BadRequestException('No seat map returned by Amadeus');
      }
      return res.data;
    } catch (err: any) {
      throw new BadRequestException(
        err.response?.data?.errors || err.message || 'Failed to fetch seat map'
      );
    }
  }












































































  async getSeatMapBeforeBooking(rawOffer: any, token: string): Promise<any> {
    console.log("WTAF" ,rawOffer);
  const payload = { data: [ rawOffer ] };

console.log("WTAF" ,payload);
  try {
    const res = await firstValueFrom(
      this.http.post(
        'https://test.api.amadeus.com/v1/shopping/seatmaps',
        payload,
        { headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          } 
        }
      )
    );
    return res.data.data;
  } catch (err: any) {
    // if Amadeus returned a JSON error body, throw it verbatim
    if (err.response?.data) {
      throw new HttpException(
        err.response.data,
        err.response.status
      );
    }
    // otherwise rethrow the message
    throw new InternalServerErrorException(err.message);
  }
}


}

