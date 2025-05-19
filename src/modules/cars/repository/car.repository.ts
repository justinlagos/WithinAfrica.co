// import { BaseRepository } from 'src/libs/core/base/base.repository';
// import { Car } from '../entity/car.entity';
// import { EntityManager, FindOptionsWhere } from 'typeorm';
// import { InjectEntityManager } from '@nestjs/typeorm';
// import { PaginatedQuery } from 'src/libs/types/global-types';

// export class CarRepository extends BaseRepository<Car> {
//   constructor(
//     @InjectEntityManager()
//     private readonly entityManager: EntityManager,
//   ) {
//     super(entityManager.getRepository(Car));
//   }

//   async findByPlateNumber(plateNumber: string): Promise<Car | null> {
//     return this.findOne({ where: { plateNumber } });
//   }

//   async findByCategory(category: string): Promise<Car[] | null> {
//     return this.findAll({ where: { category } });
//   }

//   async findOneAndUpdateById(id: string, entity: Partial<Car>): Promise<Car> {
//     return this.findOneAndUpdate({ id } as FindOptionsWhere<Car>, entity);
//   }

//   async deleteById(id: string): Promise<{ status: boolean }> {
//     return this.delete({ id } as FindOptionsWhere<Car>);
//   }

//   async findById(id: string): Promise<Car | null> {
//     return this.findOne({ where: { id } as FindOptionsWhere<Car> });
//   }

//   async findPaginatedByProvider(provider: string, query: PaginatedQuery) {
//     return this.findPaginated(
//       {
//         page: query.page,
//         size: query.size,
//         order: query.order || 'desc',
//         orderBy: query.orderBy || 'createdAt',
//         ...query,
//       },
//       {
//         where: {
//           provider,
//         },
//       },
//     );
//   }
// }
// 




import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { RentalEntity } from '../entity/rental.entity';

@Injectable()
export class CarRepository extends BaseRepository<RentalEntity> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(RentalEntity));
  }

  // Fixed: Now properly searches by bookingReference field, not id
  async findByBookingReference(reference: string): Promise<RentalEntity | null> {
    return this.findOne({ 
      where: { bookingReference: reference } as FindOptionsWhere<RentalEntity>
    });
  }

  async findByUserId(userId: string): Promise<RentalEntity[]> {
    return this.findAll({
      where: { userId } as FindOptionsWhere<RentalEntity>
    });
  }

  async findBookedRentals(): Promise<RentalEntity[]> {
    return this.findAll({
      where: { status: 'BOOKED' } as FindOptionsWhere<RentalEntity>
    });
  }

  async findOneAndUpdateById(id: string, entity: Partial<RentalEntity>): Promise<RentalEntity> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<RentalEntity>, entity);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<RentalEntity>);
  }

  async findById(id: string): Promise<RentalEntity | null> {
    return this.findOne({ 
      where: { id } as FindOptionsWhere<RentalEntity>
    });
  }

  async findPaginatedByUser(userId: string, query: PaginatedQuery) {
    return this.findPaginated(
      {
        page: query.page,
        size: query.size,
        order: query.order || 'desc',
        orderBy: query.orderBy || 'createdAt',
        ...query,
      },
      {
        where: {
          userId,
          status: 'BOOKED'
        } as FindOptionsWhere<RentalEntity>
      },
    );
  }

  async findPaginatedBookings(query: PaginatedQuery) {
    return this.findPaginated(
      {
        page: query.page,
        size: query.size,
        order: query.order || 'desc',
        orderBy: query.orderBy || 'createdAt',
        ...query,
      },
      {
        where: {
          status: 'BOOKED'
        } as FindOptionsWhere<RentalEntity>
      },
    );
  }

  // Added method for finding by user ID and rental ID (for user-specific queries)
  async findByIdAndUserId(id: string, userId: string): Promise<RentalEntity | null> {
    return this.findOne({
      where: { 
        id, 
        userId 
      } as FindOptionsWhere<RentalEntity>
    });
  }

  // Added method for finding active user bookings (could be useful)
  async findActiveUserBookings(userId: string): Promise<RentalEntity[]> {
    return this.findAll({
      where: { 
        userId,
        status: 'BOOKED'
      } as FindOptionsWhere<RentalEntity>,
      order: { createdAt: 'DESC' }
    });
  }
}