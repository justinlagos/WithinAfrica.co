"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const constants_1 = require("../../common/constants/constants");
class BaseRepository {
    constructor(entry) {
        this.entity = entry;
    }
    async save(data, options) {
        return (await this.entity.save(data, options));
    }
    async findOne(options) {
        const entity = await this.entity.findOne(options);
        return entity;
    }
    async exists(where, options) {
        const entity = await this.entity.findOne({
            ...options,
            where,
        });
        return Boolean(entity);
    }
    async findOneAndUpdate(where, partialEntity, returnEntity = true) {
        const updateResult = await this.entity.update(where, partialEntity);
        if (!updateResult.affected) {
            console.warn('Entity not found with where', where);
            throw new common_1.NotFoundException('Entity not found.');
        }
        if (returnEntity) {
            const updatedEntity = await this.findOne({ where });
            if (!updatedEntity) {
                throw new common_1.NotFoundException('Updated entity not found.');
            }
            return updatedEntity;
        }
        throw new Error('Method called with returnEntity=false but return type expects entity');
    }
    async updateAll(where, partialEntity) {
        return await this.entity.update(where, partialEntity);
    }
    async findPaginated({ page, size, filter, filterBy, order, orderBy, from, to }, options) {
        size = size ? size : 10;
        page = page ? page : 1;
        const offset = (page - 1) * size;
        let where = {
            ...options?.where,
        };
        const orderRelation = {
            [orderBy ? orderBy : constants_1.CREATED_AT_COLUMN]: order ? order : 'DESC',
        };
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
                [constants_1.CREATED_AT_COLUMN]: (0, typeorm_1.Between)(new Date(from), new Date(to)),
            };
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
    async delete(where) {
        const res = await this.entity.delete(where);
        return {
            status: !!res.affected,
        };
    }
    createQueryBuilder(alias) {
        return this.entity.createQueryBuilder(alias);
    }
    create(data) {
        return this.entity.create(data);
    }
    async findAll(options) {
        return await this.entity.find(options);
    }
    async remove(data) {
        return await this.entity.remove(data);
    }
    async search(keyword, columns, entityName, pageSize = 10, currentPage = 1, where, relations) {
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
                        queryBuilder.orWhere(`(${this.buildConditionString(condition, entityName)})`, {
                            ...condition,
                        });
                    });
                }
                else {
                    if (!where[relations]) {
                        queryBuilder.andWhere(`(${this.buildConditionString(where, entityName)})`, {
                            ...where,
                        });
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
                            queryBuilder.andWhere(`${relations}.${key} = :${relations}_${key}`, {
                                [`${relations}_${key}`]: relationConditions[key],
                            });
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
        }
        catch (error) {
            throw error;
        }
    }
    buildConditionString(condition, entityName) {
        let conditions = Object.keys(condition).map((key) => `${key} = :${key}`);
        if (entityName) {
            conditions = Object.keys(condition).map((key) => `${entityName}.${key} = :${key}`);
        }
        return conditions.join(' AND ');
    }
    async count(options) {
        try {
            return await this.entity.count(options);
        }
        catch (error) {
            console.error('Error counting entities:', error);
            throw error;
        }
    }
}
exports.BaseRepository = BaseRepository;
//# sourceMappingURL=base.repository.js.map