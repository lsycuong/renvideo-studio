import {
  Controller,
  Post,
  Req,
  Res,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Public } from 'src/common/decorators/public.decorator';
import { DataSource } from 'typeorm';
import { Account } from 'src/account/account.entity';
import { ConfigService } from '@nestjs/config';
import { PaymentEvent } from './payment-event.entity';
import { PRODUCT_MAPPING } from './config/product-mapping.config';

@Controller('webhooks/dodo')
export class WebhookController {
  private readonly logger = new Logger(WebhookController.name);

  constructor(
    private readonly dataSource: DataSource,
    private readonly config: ConfigService,
  ) {}

  @Public()
  @Post()
  async handleDodoWebhook(@Req() req: Request, @Res() res: Response) {
    const authHeader = req.headers.authorization;
    const expectedSecret = this.config.get<string>('DODO_WEBHOOK_SECRET');

    if (!expectedSecret) {
      this.logger.error(
        'DODO_WEBHOOK_SECRET is missing in environment variables',
      );
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .send('Configuration Error');
    }

    if (authHeader !== `Bearer ${expectedSecret}`) {
      this.logger.error('Invalid Webhook Signature');
      return res
        .status(HttpStatus.UNAUTHORIZED)
        .send('Invalid webhook signature');
    }

    const payload = req.body;
    this.logger.log(`Received Webhook Type: ${payload.type}`);

    try {
      switch (payload.type) {
        case 'payment.succeeded':
          const success = await this.processSuccessfulPayment(payload);
          if (!success) {
            return res.status(HttpStatus.OK).send('Skipped (Duplicate)');
          }
          break;
        case 'payment.failed':
          this.logger.warn(
            `Payment failed for transaction: ${payload.data?.payment_id}`,
          );
          break;
        default:
          this.logger.log(`Unhandled event type: ${payload.type}`);
      }
      return res.status(HttpStatus.OK).send('Webhook processed');
    } catch (error) {
      this.logger.error('Webhook Processing Error:', error.message);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).send('Error');
    }
  }

  private async processSuccessfulPayment(payload: any): Promise<boolean> {
    const data = payload.data;
    const paymentId = data.payment_id;
    const productId = data.product_cart?.[0]?.product_id;
    const userIdStr = data.metadata?.userId;

    if (!userIdStr || !productId) {
      this.logger.error(
        `Missing metadata userId or productId in payment ${paymentId}`,
      );
      return false;
    }

    const userId = parseInt(userIdStr, 10);
    const productConfig = PRODUCT_MAPPING[productId];

    if (!productConfig) {
      this.logger.warn(`Unknown Product ID: ${productId}`);
      return false;
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Idempotency Check
      const existingEvent = await queryRunner.manager.findOne(PaymentEvent, {
        where: { externalId: paymentId },
      });

      if (existingEvent) {
        this.logger.warn(`Duplicate webhook for transaction ${paymentId}. Skipping.`);
        await queryRunner.rollbackTransaction();
        return false;
      }

      // 2. Add Credits & Update Tier
      const account = await queryRunner.manager.findOne(Account, {
        where: { id: userId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!account) throw new Error(`Account with ID ${userId} not found`);

      account.credits += productConfig.credits;

      if (productConfig.isSubscription && productConfig.tier && productConfig.billingCycle) {
        account.tier = productConfig.tier;
        account.billingCycle = productConfig.billingCycle as any;
        account.planStartDate = new Date();

        const expiresAt = new Date();
        expiresAt.setDate(
          expiresAt.getDate() + (productConfig.billingCycle === 'annual' ? 365 : 30),
        );
        account.planExpiresAt = expiresAt;

        this.logger.log(`UPGRADE: User ${userId} to ${productConfig.tier}.`);
      } else {
        this.logger.log(
          `ADD-ON: User ${userId} added ${productConfig.credits} credits.`,
        );
      }

      await queryRunner.manager.save(Account, account);

      // 3. Log Payment Event
      const paymentEvent = queryRunner.manager.create(PaymentEvent, {
        externalId: paymentId,
        provider: 'dodo',
        userId: userId,
        amount: data.total_amount / 100, // Dodo usually uses cents
        currency: data.currency || 'USD',
        status: 'success',
        fullPayload: payload,
      });

      await queryRunner.manager.save(PaymentEvent, paymentEvent);

      await queryRunner.commitTransaction();
      this.logger.log(
        `SUCCESS: Transaction ${paymentId} processed for User ${userId}`,
      );
      return true;
    } catch (err) {
      this.logger.error(`Failed to update account ${userId}: ${err.message}`);
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }
}
