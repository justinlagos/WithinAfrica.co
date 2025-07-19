import { StripeService } from '../service/payment.service';
export declare class PaymentsController {
    private stripeService;
    constructor(stripeService: StripeService);
    createCheckoutSession(body: {
        amount: number;
        productName: string;
        successUrl: string;
        cancelUrl: string;
    }): Promise<{
        url: string;
    }>;
    verifySession(sessionId: string): Promise<{
        status: import("stripe").Stripe.Checkout.Session.PaymentStatus;
        customerEmail: string;
        amountTotal: number;
    }>;
    handleStripeWebhook(req: Request, signature: string, rawBody: Buffer): Promise<{
        received: boolean;
    }>;
    getReceipt(sessionId: string): Promise<{
        receiptUrl: string;
    }>;
}
