export declare class BaseResponse<T> {
    success: boolean;
    message: string;
    data?: T | null;
    constructor(success: boolean, message: string, data?: T | null);
    static successResponse<T>(data?: T, message?: string): BaseResponse<T>;
    static errorResponse<T>(message: string, data?: T | null): BaseResponse<T>;
}
