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

  async findByIdAndUserId(id: string, userId: string): Promise<RentalEntity | null> {
    return this.findOne({
      where: { 
        id, 
        userId 
      } as FindOptionsWhere<RentalEntity>
    });
  }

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