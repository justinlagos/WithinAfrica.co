import Stripe from 'stripe';
export declare class StripeService {
    private stripe;
    private webhookSecret;
    private readonly logger;
    constructor();
    createCheckoutSession(priceData: {
        amount: number;
        productName: string;
    }, successUrl: string, cancelUrl: string): Promise<Stripe.Response<Stripe.Checkout.Session>>;
    retrieveSession(sessionId: string): Promise<Stripe.Response<Stripe.Checkout.Session>>;
    handleWebhook(rawBody: Buffer, signature: string): Promise<{
        received: boolean;
    }>;
    private handleSuccessfulPayment;
    private handleExpiredSession;
    private handleFailedPayment;
    private handleInvoicePaymentSucceeded;
    private handleSubscriptionCreated;
    getReceiptUrl(sessionId: string): Promise<string | null>;
    refundPayment(sessionId: string, amount?: number): Promise<Stripe.Response<Stripe.Refund>>;
    getCustomerPayments(customerEmail: string): Promise<Stripe.PaymentIntent[]>;
}
