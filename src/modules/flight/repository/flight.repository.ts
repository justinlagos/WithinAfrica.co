// // src/flight/repository/flight.repository.ts

// import { Injectable } from '@nestjs/common';
// import { EntityManager } from 'typeorm';
// import { InjectEntityManager } from '@nestjs/typeorm';

// import { FlightSearch } from '../entity/tr_flight-search.entity';
// import { FlightSelection } from '../entity/tr_flight-selection.entity';
// import { FlightBooking } from '../entity/tr_flight-booking.entity';

// @Injectable()
// export class FlightsRepository {
//   private readonly searchRepo    = this.em.getRepository(FlightSearch);
//   private readonly selectionRepo = this.em.getRepository(FlightSelection);
//   private readonly bookingRepo   = this.em.getRepository(FlightBooking);

//   constructor(@InjectEntityManager() private readonly em: EntityManager) {}

//   // ─── FlightSearch ────────────────────────────────────────────────────────────

//   async createSearch(input: Partial<FlightSearch>): Promise<FlightSearch> {
//     const rec = this.searchRepo.create(input);
//     return this.searchRepo.save(rec);
//   }

//   async findSearchById(id: string): Promise<FlightSearch | null> {
//     return this.searchRepo.findOne({
//       where: { id },
//       relations: ['selections'],
//     });
//   }

//   async findAllSearches(): Promise<FlightSearch[]> {
//     return this.searchRepo.find({
//       order: { createdAt: 'DESC' },
//     });
//   }

//   // ─── FlightSelection ────────────────────────────────────────────────────────

//   async createSelection(input: Partial<FlightSelection>): Promise<FlightSelection> {
//     const rec = this.selectionRepo.create(input);
//     return this.selectionRepo.save(rec);
//   }

//   async findSelectionById(id: string): Promise<FlightSelection | null> {
//     return this.selectionRepo.findOne({
//       where: { id },
//       relations: ['search'],
//     });
//   }

//   // ─── FlightBooking ──────────────────────────────────────────────────────────

//   async createBooking(input: Partial<FlightBooking>): Promise<FlightBooking> {
//     const rec = this.bookingRepo.create(input);
//     return this.bookingRepo.save(rec);
//   }

//   async findBookingById(id: string): Promise<FlightBooking | null> {
//     return this.bookingRepo.findOne({
//       where: { id },
//       relations: ['selection', 'selection.search'],
//     });
//   }

//   async findAllBookings(): Promise<FlightBooking[]> {
//     return this.bookingRepo.find({
//       relations: ['selection'],
//       order: { bookedAt: 'DESC' },
//     });
//   }
// }
