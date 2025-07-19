"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const payment_service_1 = require("../service/payment.service");
let PaymentsController = class PaymentsController {
    constructor(stripeService) {
        this.stripeService = stripeService;
    }
    async createCheckoutSession(body) {
        const session = await this.stripeService.createCheckoutSession({ amount: body.amount, productName: body.productName }, body.successUrl, body.cancelUrl);
        return { url: session.url };
    }
    async verifySession(sessionId) {
        const session = await this.stripeService.retrieveSession(sessionId);
        return {
            status: session.payment_status,
            customerEmail: session.customer_details?.email,
            amountTotal: session.amount_total,
        };
    }
    async handleStripeWebhook(req, signature, rawBody) {
        return this.stripeService.handleWebhook(rawBody, signature);
    }
    async getReceipt(sessionId) {
        const receiptUrl = await this.stripeService.getReceiptUrl(sessionId);
        return { receiptUrl };
    }
};
exports.PaymentsController = PaymentsController;
__decorate([
    (0, common_1.Post)('create-checkout-session'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "createCheckoutSession", null);
__decorate([
    (0, common_1.Get)('verify-session'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('session_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "verifySession", null);
__decorate([
    (0, common_1.Post)('webhook'),
    (0, common_1.HttpCode)(200),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('stripe-signature')),
    __param(2, (0, common_1.RawBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Request, String, Buffer]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "handleStripeWebhook", null);
__decorate([
    (0, common_1.Get)('receipt'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('session_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "getReceipt", null);
exports.PaymentsController = PaymentsController = __decorate([
    (0, common_1.Controller)({
        path: 'payments',
        version: '1',
    }),
    __metadata("design:paramtypes", [payment_service_1.StripeService])
], PaymentsController);
//# sourceMappingURL=payment.controller.js.map