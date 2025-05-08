// import { Injectable, NotFoundException } from '@nestjs/common';
// import { FlightsRepository } from '../repository/flight.repository';

// import { FlightSearchDto } from '../dto/tr_getFlight.dto';
// import { FlightSelectDto } from '../dto/tr_flight-select.dto';
// import { FlightBookingDto } from '../dto/tr_flight-booking.dto';

// @Injectable()
// export class FlightService {
//   constructor(private readonly flightsRepo: FlightsRepository) {}

//   // POST /flight/search
//   async saveSearch(dto: FlightSearchDto) {
//     // parse any JSON strings (e.g. passengers)
//     const passengers =
//       typeof dto.passengers === 'string' ? JSON.parse(dto.passengers) : dto.passengers;
//     return this.flightsRepo.createSearch({ ...dto, passengers });
//   }

//   // GET /flight/search/:id
//   async getSearch(id: string) {
//     const rec = await this.flightsRepo.findSearchById(id);
//     if (!rec) throw new NotFoundException(`Search ${id} not found`);
//     return rec;
//   }

//   // GET /flight/search
//   async listSearches() {
//     return this.flightsRepo.findAllSearches();
//   }

//   // POST /flight/select
//   async selectFlight(dto: FlightSelectDto) {
//     const search = await this.flightsRepo.findSearchById(dto.searchId);
//     if (!search) throw new NotFoundException(`Search ${dto.searchId} not found`);

//     return this.flightsRepo.createSelection({
//       search,
//       selectedOfferId: dto.selectedOfferId,
//     });
//   }

//   // GET /flight/select/:id
//   async getSelection(id: string) {
//     const rec = await this.flightsRepo.findSelectionById(id);
//     if (!rec) throw new NotFoundException(`Selection ${id} not found`);
//     return rec;
//   }

//   // POST /flight/book
//   async bookFlight(dto: FlightBookingDto) {
//     const selection = await this.flightsRepo.findSelectionById(dto.selectionId);
//     if (!selection) throw new NotFoundException(`Selection ${dto.selectionId} not found`);

//     const passengers =
//       typeof dto.passengers === 'string' ? JSON.parse(dto.passengers) : dto.passengers;

//     return this.flightsRepo.createBooking({ selection, passengers });
//   }

//   // GET /flight/book/:id
//   async getBooking(id: string) {
//     const rec = await this.flightsRepo.findBookingById(id);
//     if (!rec) throw new NotFoundException(`Booking ${id} not found`);
//     return rec;
//   }

//   // GET /flight/book
//   async listBookings() {
//     return this.flightsRepo.findAllBookings();
//   }
// }

import { Injectable } from '@nestjs/common';
import { FlightSearchRepository } from '../repository/flight-search.repository';
import { FlightBookingRepository } from '../repository/flight-booking.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FlightService {
  constructor(
    private readonly searchRepo: FlightSearchRepository,
    private readonly bookingRepo: FlightBookingRepository,
  ) {}

  async getFlight(payload) {
    const saved = await this.searchRepo.create({
      ...payload,
      userId: payload.userId, // from auth/session
    });
    return saved;
  }

  async saveBooking(data) {
    const bookingReference = `TRAVU-${uuidv4().split('-')[0].toUpperCase()}`;
    return this.bookingRepo.create({
      ...data,
      bookingReference,
    });
  }

  async findBookingById(id: string) {
    return this.bookingRepo.findById(id);
  }

  async findAllBookings(userId: string, query) {
    return this.bookingRepo.findPaginatedByUser(userId, query);
  }

  async findByBookingReference(ref: string) {
    return this.bookingRepo.findByBookingReference(ref);
  }
}
