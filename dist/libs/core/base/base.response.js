"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseResponse = void 0;
class BaseResponse {
    constructor(success, message, data) {
        this.success = success;
        this.message = message;
        this.data = { ...data };
    }
    static successResponse(data, message = 'Success') {
        return new BaseResponse(true, message, data);
    }
    static errorResponse(message, data) {
        return new BaseResponse(false, message, data);
    }
}
exports.BaseResponse = BaseResponse;
//# sourceMappingURL=base.response.js.map