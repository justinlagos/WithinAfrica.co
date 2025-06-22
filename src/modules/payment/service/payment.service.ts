import { Config } from 'src/config';
import { Injectable, Logger } from '@nestjs/common';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
  private stripe: Stripe;
  private webhookSecret = Config.STRIPE_WEBHOOK_SECRET;
  private readonly logger = new Logger(StripeService.name);

  constructor() {
    this.stripe = new Stripe(Config.STRIPE_SECRET_KEY, {
      apiVersion: '2025-05-28.basil',
    });
  }

  async createCheckoutSession(
    priceData: { amount: number; productName: string },
    successUrl: string,
    cancelUrl: string,
  ) {
    return await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: priceData.productName,
            },
            unit_amount: priceData.amount * 100, // cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
    });
  }

  async retrieveSession(sessionId: string) {
    return await this.stripe.checkout.sessions.retrieve(sessionId);
  }

  async handleWebhook(rawBody: Buffer, signature: string) {
    let event: Stripe.Event;

    try {
      event = this.stripe.webhooks.constructEvent(
        rawBody,
        signature,
        this.webhookSecret,
      );
    } catch (err) {
      this.logger.error('Webhook signature verification failed:', err.message);
      throw new Error('Invalid signature');
    }

    this.logger.log(`Received webhook event: ${event.type}`);

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        await this.handleSuccessfulPayment(
          event.data.object as Stripe.Checkout.Session,
        );
        break;
      case 'checkout.session.expired':
        await this.handleExpiredSession(
          event.data.object as Stripe.Checkout.Session,
        );
        break;
      case 'payment_intent.payment_failed':
        await this.handleFailedPayment(
          event.data.object as Stripe.PaymentIntent,
        );
        break;
      case 'invoice.payment_succeeded':
        await this.handleInvoicePaymentSucceeded(
          event.data.object as Stripe.Invoice,
        );
        break;
      case 'customer.subscription.created':
        await this.handleSubscriptionCreated(
          event.data.object as Stripe.Subscription,
        );
        break;
      default:
        this.logger.log(`Unhandled event type: ${event.type}`);
    }

    return { received: true };
  }

  private async handleSuccessfulPayment(session: Stripe.Checkout.Session) {
    this.logger.log('Payment successful:', {
      sessionId: session.id,
      customerEmail: session.customer_details?.email,
      amountPaid: session.amount_total,
      paymentStatus: session.payment_status,
    });

    // TODO: Save order to your database
    // TODO: Send confirmation email
    // TODO: Provision digital products
    // TODO: Update inventory
    // TODO: Create user account if needed

    // Example: You might want to save this to your database
    /*
    await this.orderService.create({
      sessionId: session.id,
      customerEmail: session.customer_details?.email,
      amount: session.amount_total,
      status: 'completed',
      createdAt: new Date(),
    });
    */
  }

  private async handleExpiredSession(session: Stripe.Checkout.Session) {
    this.logger.log('Checkout session expired:', session.id);
    // TODO: Handle expired sessions (maybe send reminder email)
  }

  private async handleFailedPayment(paymentIntent: Stripe.PaymentIntent) {
    this.logger.log('Payment failed:', {
      paymentIntentId: paymentIntent.id,
      failureCode: paymentIntent.last_payment_error?.code,
      failureMessage: paymentIntent.last_payment_error?.message,
    });
    // TODO: Handle failed payment (notify customer, retry logic, etc.)
  }

  private async handleInvoicePaymentSucceeded(invoice: Stripe.Invoice) {
    this.logger.log('Invoice payment succeeded:', invoice.id);
    // TODO: Handle subscription payments
  }

  private async handleSubscriptionCreated(subscription: Stripe.Subscription) {
    this.logger.log('Subscription created:', subscription.id);
    // TODO: Handle new subscriptions
  }

  async getReceiptUrl(sessionId: string): Promise<string | null> {
    try {
      const session = await this.stripe.checkout.sessions.retrieve(sessionId, {
        expand: ['payment_intent.charges'],
      });
      const paymentIntent = session.payment_intent as Stripe.PaymentIntent & {
        charges: Stripe.ApiList<Stripe.Charge>;
      };
      return paymentIntent?.charges?.data[0]?.receipt_url || null;
    } catch (error) {
      this.logger.error('Error retrieving receipt URL:', error);
      return null;
    }
  }

  // Additional utility methods
  async refundPayment(sessionId: string, amount?: number) {
    const session = await this.retrieveSession(sessionId);
    const paymentIntent = session.payment_intent as string;

    return await this.stripe.refunds.create({
      payment_intent: paymentIntent,
      amount: amount, // If not provided, refunds full amount
    });
  }

  async getCustomerPayments(customerEmail: string) {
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
}
