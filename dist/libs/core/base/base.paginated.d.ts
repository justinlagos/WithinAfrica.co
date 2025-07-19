export interface Pagination {
    page: number;
    size: number;
    total: number;
}
export declare class PaginatedResponse<T> {
    success: boolean;
    message: string;
    data?: T | null;
    pagination: Pagination;
    constructor(success: boolean, message: string, data: T | null, pagination: Pagination);
    static successResponse<T>(data: T, pagination: Pagination, message?: string): PaginatedResponse<T>;
    static errorResponse<T>(message: string, data: T | null, pagination: Pagination): PaginatedResponse<T>;
}
