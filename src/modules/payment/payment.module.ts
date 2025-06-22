import { Module } from '@nestjs/common';
import { PaymentsController } from './controller/payment.controller';
import { StripeService } from './service/payment.service';

@Module({
  imports: [],
  controllers: [PaymentsController],
  providers: [StripeService],
})
export class PaymentModule {}
