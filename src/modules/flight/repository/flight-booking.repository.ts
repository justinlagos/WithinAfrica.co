import { BaseRepository } from 'src/libs/core/base/base.repository';
import { FlightBooking } from '../entity/tr_flight-booking.entity';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';

export class FlightBookingRepository extends BaseRepository<FlightBooking> {
  constructor(@InjectEntityManager() private readonly em: EntityManager) {
    super(em.getRepository(FlightBooking));
  }


    async findAllBookings(): Promise<FlightBooking[]> {
    return this.findAll();
  }


  async findById(id: string): Promise<FlightBooking | null> {
    return this.findOne({ where: { id } as FindOptionsWhere<FlightBooking> });
  }

  async findByBookingReference(ref: string): Promise<FlightBooking | null> {
    return this.findOne({ where: { bookingReference: ref } });
  }

  async findPaginatedByUser(userId: string, query) {
    return this.findPaginated(
      {
        page: query.page,
        size: query.size,
        order: query.order || 'desc',
        orderBy: query.orderBy || 'createdAt',
        ...query,
      },
      {
        where: { userId },
      },
    );
  }
}
