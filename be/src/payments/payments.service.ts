import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  private readonly dodoApiUrl =
    process.env.DODO_PAYMENTS_API_URL || 'https://live.dodopayments.com';
  private readonly apiKey = process.env.DODO_PAYMENTS_API_KEY;

  constructor(private readonly httpService: HttpService) {}

  async createCheckoutSession(
    productId: string,
    quantity: number,
    customerEmail: string,
    metadata: Record<string, any> = {},
  ) {
    if (!this.apiKey) {
      this.logger.error('DODO_PAYMENTS_API_KEY is missing');
      throw new HttpException(
        'Payment configuration missing',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    try {
      this.logger.log(
        `Initiating checkout for: ${productId}, User ID: ${metadata.userId}`,
      );

      const response = await firstValueFrom(
        this.httpService.post(
          `${this.dodoApiUrl}/checkouts`,
          {
            product_cart: [
              {
                product_id: productId,
                quantity: quantity || 1,
              },
            ],
            customer: {
              email: customerEmail,
            },
            metadata: metadata,
            return_url: process.env.DODO_PAYMENTS_RETURN_URL,
          },
          {
            headers: {
              Authorization: `Bearer ${this.apiKey}`,
              'Content-Type': 'application/json',
            },
          },
        ),
      );

      this.logger.log(
        `Checkout session created: ${response.data.payment_id || response.data.id}`,
      );

      return response.data;
    } catch (error) {
      const errorData = error.response?.data;
      this.logger.error(
        `Dodo Payments Error: ${JSON.stringify(errorData || error.message)}`,
      );

      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error: 'Could not create payment session',
          details: errorData?.message || error.message,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
