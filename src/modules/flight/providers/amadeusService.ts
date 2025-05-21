import { Injectable, NotFoundException ,BadRequestException} from '@nestjs/common';
import { GetFlightDto } from '../dto/tr_getFlight.dto';
import { FlightOfferDto } from '../dto/flightOffer.dto';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AmadeusService {
  constructor(
    private readonly http: HttpService,
  ) {}

  private async fetchToken(): Promise<string> {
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
    if (jt !== 'oneway' && !dto.returnDate) {
      throw new BadRequestException(
        'Return date is required for round-trip or multi-city journeys.'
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
          adults: dto.adults || 1,
          travelClass: dto.travelClass?.toUpperCase() || 'ECONOMY',
          nonStop: dto.nonStop || false,
          currencyCode: dto.currency || 'USD',
        },
        headers: { Authorization: `Bearer ${token}` },
      })
    );

    const flightOffers = res.data.data as any[];
    const dictionaries = res.data.dictionaries || {};
    const locations = dictionaries.locations || {};
    const carriers = dictionaries.carriers || {};

    // 3) No results
    if (!Array.isArray(flightOffers) || flightOffers.length === 0) {
      throw new NotFoundException('No flights were found for the given search.');
    }

    // 4) Map to FlightOfferDto
    return flightOffers.map((offer) => {
      const itin = offer.itineraries[0];
      const seg = itin.segments[0];
      const price = offer.price;

      const originCode = seg.departure.iataCode;
      const destCode = seg.arrival.iataCode;

      // build human-readable names from dictionaries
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
        sessionId: offer.id,
        fareSourceCode:
          offer.pricingOptions?.fareType?.[0] ||
          offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.fareBasis,
      } as FlightOfferDto;
    });
  }
}

