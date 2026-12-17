import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PaypalController } from './paypal.controller';
import { PaypalService } from './paypal.service';
import { PaypalWebhookController } from './paypal-webhook.controller';

@Module({
  imports: [HttpModule],
  controllers: [PaypalController, PaypalWebhookController],
  providers: [PaypalService],
  exports: [PaypalService],
})
export class PaypalModule {}
