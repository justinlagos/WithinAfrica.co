import { NotFoundException } from '@nestjs/common';
import {
  Between,
  DeepPartial,
  FindManyOptions,
  FindOneOptions,
  FindOptionsOrder,
  FindOptionsWhere,
  Repository,
  SaveOptions,
} from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { BaseEntity } from './baseEntity';
import { PaginatedQuery } from 'src/libs/types/global-types';
import { CREATED_AT_COLUMN } from 'src/libs/common/constants/constants';

export abstract class BaseRepository<T extends BaseEntity> {
  private entity: Repository<T>;
  protected constructor(entry: Repository<T>) {
    this.entity = entry;
  }

  async save(
    data: DeepPartial<T>,
    options?: SaveOptions & {
      reload: false;
    },
  ): Promise<T> {
    return (await this.entity.save(data, options)) as T;
  }

  async findOne(options: FindOneOptions<T>): Promise<T | null> {
    const entity = await this.entity.findOne(options);
    return entity;
  }

  async exists(
    where: FindOptionsWhere<T>,
    options?: FindOneOptions<T>,
  ): Promise<boolean> {
    const entity = await this.entity.findOne({
      ...options,
      where,
    });
    return Boolean(entity);
  }

  async findOneAndUpdate(
    where: FindOptionsWhere<T>,
    partialEntity: QueryDeepPartialEntity<T>,
    returnEntity = true,
  ): Promise<T> {
    const updateResult = await this.entity.update(where, partialEntity);

    if (!updateResult.affected) {
      console.warn('Entity not found with where', where);
      throw new NotFoundException('Entity not found.');
    }

    if (returnEntity) {
      // Use the original where clause to find the updated entity
      const updatedEntity = await this.findOne({ where });

      if (!updatedEntity) {
        throw new NotFoundException('Updated entity not found.');
      }

      return updatedEntity;
    }

    // This shouldn't happen in practice since returnEntity defaults to true
    throw new Error(
      'Method called with returnEntity=false but return type expects entity',
    );
  }

  async updateAll(
    where: FindOptionsWhere<T>,
    partialEntity: QueryDeepPartialEntity<T>,
  ) {
    return await this.entity.update(where, partialEntity);
  }

  async findPaginated(
    { page, size, filter, filterBy, order, orderBy, from, to }: PaginatedQuery,
    options?: FindManyOptions<T>,
  ) {
    size = size ? size : 10;
    page = page ? page : 1;
    const offset = (page - 1) * size;

    let where: FindOptionsWhere<T> | FindOptionsWhere<T>[] = {
      ...options?.where,
    };

    const orderRelation = {
      [orderBy ? orderBy : CREATED_AT_COLUMN]: order ? order : 'DESC',
    } as FindOptionsOrder<T>;

    if (filter && filterBy) {
      filter = filter === 'true' ? true : filter === 'false' ? false : filter;
      where = {
        ...where,
        [filterBy]: filter,
      };
    }

    if (from && to) {
      where = {
        ...where,
        [CREATED_AT_COLUMN]: Between(new Date(from), new Date(to)),
      } as FindOptionsWhere<T>;
    }

    const res = await this.entity.findAndCount({
      take: size,
      skip: offset,
      where: {
        ...where,
      },
      order: {
        ...orderRelation,
      },
      ...options,
    });

    const [data, total] = res;

    return {
      data,
      pagination: {
        total,
        size: +size,
        page: +page,
      },
    };
  }

  async delete(where: FindOptionsWhere<T>) {
    const res = await this.entity.delete(where);
    return {
      status: !!res.affected,
    };
  }

  createQueryBuilder(alias?: string) {
    return this.entity.createQueryBuilder(alias);
  }

  public create(data: DeepPartial<T>): T {
    return this.entity.create(data);
  }

  public async findAll(options?: FindManyOptions<T>): Promise<T[]> {
    return await this.entity.find(options);
  }

  public async remove(data: T): Promise<T> {
    return await this.entity.remove(data);
  }

  async search(
    keyword: string,
    columns: string[],
    entityName: string,
    pageSize = 10,
    currentPage = 1,
    where?: FindOptionsWhere<T> | FindOptionsWhere<T>[],
    relations?: string,
  ) {
    try {
      const queryBuilder = this.createQueryBuilder(entityName);

      const whereConditions = columns.map((column) => {
        if (column.includes('.')) {
          return `${column} LIKE :term`;
        }
        return `${entityName}.${column} LIKE :term`;
      });

      const offset = (currentPage - 1) * pageSize;

      queryBuilder.where(`(${whereConditions.join(' OR ')})`, {
        term: `%${keyword}%`,
      });

      if (where) {
        if (Array.isArray(where)) {
          where.forEach((condition) => {
            queryBuilder.orWhere(
              `(${this.buildConditionString(condition, entityName)})`,
              {
                ...condition,
              },
            );
          });
        } else {
          if (!where[relations]) {
            queryBuilder.andWhere(
              `(${this.buildConditionString(where, entityName)})`,
              {
                ...where,
              },
            );
          }
        }
      }

      if (relations) {
        queryBuilder.leftJoinAndSelect(`${entityName}.${relations}`, relations);

        if (where && !Array.isArray(where) && where[relations]) {
          const relationConditions = where[relations];
          delete where[relations];
          for (const key in relationConditions) {
            if (relationConditions.hasOwnProperty(key)) {
              queryBuilder.andWhere(
                `${relations}.${key} = :${relations}_${key}`,
                {
                  [`${relations}_${key}`]: relationConditions[key],
                },
              );
            }
          }
        }
      }

      const [data, total] = await Promise.all([
        queryBuilder.take(pageSize).skip(offset).getMany(),
        queryBuilder.getCount(),
      ]);

      return {
        data,
        pagination: {
          total,
          size: pageSize,
          page: currentPage,
        },
      };
    } catch (error) {
      throw error;
    }
  }

  buildConditionString(
    condition: FindOptionsWhere<T>,
    entityName?: string,
  ): string {
    let conditions = Object.keys(condition).map((key) => `${key} = :${key}`);
    if (entityName) {
      conditions = Object.keys(condition).map(
        (key) => `${entityName}.${key} = :${key}`,
      );
    }
    return conditions.join(' AND ');
  }

  async count(options?: FindManyOptions<T>): Promise<number> {
    try {
      return await this.entity.count(options);
    } catch (error) {
      console.error('Error counting entities:', error);
      throw error;
    }
  }
}
