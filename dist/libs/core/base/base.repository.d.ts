import { DeepPartial, FindManyOptions, FindOneOptions, FindOptionsWhere, Repository, SaveOptions } from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { BaseEntity } from './baseEntity';
import { PaginatedQuery } from 'src/libs/types/global-types';
export declare abstract class BaseRepository<T extends BaseEntity> {
    private entity;
    protected constructor(entry: Repository<T>);
    save(data: DeepPartial<T>, options?: SaveOptions & {
        reload: false;
    }): Promise<T>;
    findOne(options: FindOneOptions<T>): Promise<T | null>;
    exists(where: FindOptionsWhere<T>, options?: FindOneOptions<T>): Promise<boolean>;
    findOneAndUpdate(where: FindOptionsWhere<T>, partialEntity: QueryDeepPartialEntity<T>, returnEntity?: boolean): Promise<T>;
    updateAll(where: FindOptionsWhere<T>, partialEntity: QueryDeepPartialEntity<T>): Promise<import("typeorm").UpdateResult>;
    findPaginated({ page, size, filter, filterBy, order, orderBy, from, to }: PaginatedQuery, options?: FindManyOptions<T>): Promise<{
        data: T[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
    delete(where: FindOptionsWhere<T>): Promise<{
        status: boolean;
    }>;
    createQueryBuilder(alias?: string): import("typeorm").SelectQueryBuilder<T>;
    create(data: DeepPartial<T>): T;
    findAll(options?: FindManyOptions<T>): Promise<T[]>;
    remove(data: T): Promise<T>;
    search(keyword: string, columns: string[], entityName: string, pageSize?: number, currentPage?: number, where?: FindOptionsWhere<T> | FindOptionsWhere<T>[], relations?: string): Promise<{
        data: T[];
        pagination: {
            total: number;
            size: number;
            page: number;
        };
    }>;
    buildConditionString(condition: FindOptionsWhere<T>, entityName?: string): string;
    count(options?: FindManyOptions<T>): Promise<number>;
}
