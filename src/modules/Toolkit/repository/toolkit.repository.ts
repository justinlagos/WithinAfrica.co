// src/toolkit/repository/toolkit.repository.ts

import { ToolkitCategory } from 'src/libs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';
import { BaseRepository } from 'src/libs/core/base/base.repository';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { ToolkitEntry } from '../entity/toolkit.entity';
export class ToolkitRepository extends BaseRepository<ToolkitEntry> {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {
    super(entityManager.getRepository(ToolkitEntry));
  }

  async findById(id: string): Promise<ToolkitEntry | null> {
    return this.findOne({ where: { id } });
  }

  async findByCategory(category: ToolkitCategory): Promise<ToolkitEntry[]> {
    return this.findAll({ where: { category } });
  }

  async findOneAndUpdateById(id: string, data: Partial<ToolkitEntry>): Promise<ToolkitEntry> {
    return this.findOneAndUpdate({ id } as FindOptionsWhere<ToolkitEntry>, data);
  }

  async deleteById(id: string): Promise<{ status: boolean }> {
    return this.delete({ id } as FindOptionsWhere<ToolkitEntry>);
  }

  async findPaginated(query: PaginatedQuery) {
    return super.findPaginated({
      page: query.page,
      size: query.size,
      order: query.order || 'desc',
      orderBy: query.orderBy || 'createdAt',
      filter: query.filter,
      filterBy: query.filterBy,
      from: query.from,
      to: query.to,
    });
  }
}
