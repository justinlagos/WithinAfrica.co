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
var StripeService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.StripeService = void 0;
const config_1 = require("../../../config");
const common_1 = require("@nestjs/common");
const stripe_1 = require("stripe");
let StripeService = StripeService_1 = class StripeService {
    constructor() {
        this.webhookSecret = config_1.Config.STRIPE_WEBHOOK_SECRET;
        this.logger = new common_1.Logger(StripeService_1.name);
        this.stripe = new stripe_1.default(config_1.Config.STRIPE_SECRET_KEY, {
            apiVersion: '2025-05-28.basil',
        });
    }
    async createCheckoutSession(priceData, successUrl, cancelUrl) {
        return await this.stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: priceData.productName,
                        },
                        unit_amount: priceData.amount * 100,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: successUrl,
            cancel_url: cancelUrl,
        });
    }
    async retrieveSession(sessionId) {
        return await this.stripe.checkout.sessions.retrieve(sessionId);
    }
    async handleWebhook(rawBody, signature) {
        let event;
        try {
            event = this.stripe.webhooks.constructEvent(rawBody, signature, this.webhookSecret);
        }
        catch (err) {
            this.logger.error('Webhook signature verification failed:', err.message);
            throw new Error('Invalid signature');
        }
        this.logger.log(`Received webhook event: ${event.type}`);
        switch (event.type) {
            case 'checkout.session.completed':
                await this.handleSuccessfulPayment(event.data.object);
                break;
            case 'checkout.session.expired':
                await this.handleExpiredSession(event.data.object);
                break;
            case 'payment_intent.payment_failed':
                await this.handleFailedPayment(event.data.object);
                break;
            case 'invoice.payment_succeeded':
                await this.handleInvoicePaymentSucceeded(event.data.object);
                break;
            case 'customer.subscription.created':
                await this.handleSubscriptionCreated(event.data.object);
                break;
            default:
                this.logger.log(`Unhandled event type: ${event.type}`);
        }
        return { received: true };
    }
    async handleSuccessfulPayment(session) {
        this.logger.log('Payment successful:', {
            sessionId: session.id,
            customerEmail: session.customer_details?.email,
            amountPaid: session.amount_total,
            paymentStatus: session.payment_status,
        });
    }
    async handleExpiredSession(session) {
        this.logger.log('Checkout session expired:', session.id);
    }
    async handleFailedPayment(paymentIntent) {
        this.logger.log('Payment failed:', {
            paymentIntentId: paymentIntent.id,
            failureCode: paymentIntent.last_payment_error?.code,
            failureMessage: paymentIntent.last_payment_error?.message,
        });
    }
    async handleInvoicePaymentSucceeded(invoice) {
        this.logger.log('Invoice payment succeeded:', invoice.id);
    }
    async handleSubscriptionCreated(subscription) {
        this.logger.log('Subscription created:', subscription.id);
    }
    async getReceiptUrl(sessionId) {
        try {
            const session = await this.stripe.checkout.sessions.retrieve(sessionId, {
                expand: ['payment_intent.charges'],
            });
            const paymentIntent = session.payment_intent;
            return paymentIntent?.charges?.data[0]?.receipt_url || null;
        }
        catch (error) {
            this.logger.error('Error retrieving receipt URL:', error);
            return null;
        }
    }
    async refundPayment(sessionId, amount) {
        const session = await this.retrieveSession(sessionId);
        const paymentIntent = session.payment_intent;
        return await this.stripe.refunds.create({
            payment_intent: paymentIntent,
            amount: amount,
        });
    }
    async getCustomerPayments(customerEmail) {
        const customers = await this.stripe.customers.list({
            email: customerEmail,
            limit: 1,
        });
        if (customers.data.length === 0) {
            return [];
        }
        const customer = customers.data[0];
        const paymentIntents = await this.stripe.paymentIntents.list({
            customer: customer.id,
            limit: 100,
        });
        return paymentIntents.data;
    }
};
exports.StripeService = StripeService;
exports.StripeService = StripeService = StripeService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], StripeService);
//# sourceMappingURL=payment.service.js.map