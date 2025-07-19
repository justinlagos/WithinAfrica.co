export interface BaseService<T> {
    create(entity: T): Promise<T>;
    findAll(): Promise<T[]>;
    update(id: string, entity: Partial<T>): Promise<T>;
    delete(id: string): Promise<void>;
    findById(id: string): Promise<T | null>;
}
