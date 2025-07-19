"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginatedResponse = void 0;
class PaginatedResponse {
    constructor(success, message, data, pagination) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.pagination = pagination;
    }
    static successResponse(data, pagination, message = 'Success') {
        return new PaginatedResponse(true, message, data, pagination);
    }
    static errorResponse(message, data, pagination) {
        return new PaginatedResponse(false, message, data, pagination);
    }
}
exports.PaginatedResponse = PaginatedResponse;
//# sourceMappingURL=base.paginated.js.map