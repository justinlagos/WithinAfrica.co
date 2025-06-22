// payments.controller.ts
import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  HttpCode,
  Req,
  RawBody,
  Headers,
} from '@nestjs/common';
import { StripeService } from '../service/payment.service';

@Controller({
  path: 'payments',
  version: '1',
})
export class PaymentsController {
  constructor(private stripeService: StripeService) {}

  @Post('create-checkout-session')
  async createCheckoutSession(
    @Body()
    body: {
      amount: number;
      productName: string;
      successUrl: string;
      cancelUrl: string;
    },
  ) {
    const session = await this.stripeService.createCheckoutSession(
      { amount: body.amount, productName: body.productName },
      body.successUrl,
      body.cancelUrl,
    );

    return { url: session.url };
  }

  @Get('verify-session')
  async verifySession(@Query('session_id') sessionId: string) {
    const session = await this.stripeService.retrieveSession(sessionId);
    return {
      status: session.payment_status,
      customerEmail: session.customer_details?.email,
      amountTotal: session.amount_total,
    };
  }

  @Post('webhook')
  @HttpCode(200)
  async handleStripeWebhook(
    @Req() req: Request,
    @Headers('stripe-signature') signature: string,
    @RawBody() rawBody: Buffer,
  ) {
    return this.stripeService.handleWebhook(rawBody, signature);
  }

  @Get('receipt')
  async getReceipt(@Query('session_id') sessionId: string) {
    const receiptUrl = await this.stripeService.getReceiptUrl(sessionId);
    return { receiptUrl };
  }
}
