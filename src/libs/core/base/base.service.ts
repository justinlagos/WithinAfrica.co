export interface BaseService<T> {
  create(entity: T): Promise<T>;
  findOne(id: number): Promise<T | null>;
  findAll(): Promise<T[]>;
  update(id: number, entity: Partial<T>): Promise<T>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<T | null>;
}
