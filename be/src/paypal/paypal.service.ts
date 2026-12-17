import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PaypalService {
  private readonly logger = new Logger(PaypalService.name);

  private readonly clientId = process.env.PAYPAL_CLIENT_ID;
  private readonly clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  private readonly baseUrl =
    process.env.PAYPAL_API_URL || 'https://api-m.paypal.com';

  // Cơ chế Caching Token để tối ưu Scalability
  private cachedAccessToken: string | null = null;
  private tokenExpiryTime: number = 0;

  constructor(private readonly httpService: HttpService) {}

  /**
   * Lấy OAuth2 Access Token kèm cơ chế Caching
   */
  private async getAccessToken(): Promise<string> {
    const currentTime = Date.now();

    // Kiểm tra cache: Sử dụng biến cục bộ để Narrowing type
    const cachedToken = this.cachedAccessToken;
    if (cachedToken && currentTime < this.tokenExpiryTime - 300000) {
      return cachedToken; // TypeScript hiểu chắc chắn đây là string
    }

    const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString(
      'base64',
    );

    try {
      this.logger.log('Requesting new PayPal Access Token...');

      const response = await firstValueFrom(
        this.httpService.post(
          `${this.baseUrl}/v1/oauth2/token`,
          'grant_type=client_credentials',
          {
            timeout: 10000,
            headers: {
              Authorization: `Basic ${auth}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          },
        ),
      );

      const data = response.data;

      // Kiểm tra dữ liệu trả về từ PayPal
      if (!data || !data.access_token) {
        throw new Error('PayPal response did not contain an access_token');
      }

      // Gán giá trị mới vào cache
      const newToken = data.access_token; // newToken là string
      this.cachedAccessToken = newToken;

      const expiresIn = data.expires_in || 3600;
      this.tokenExpiryTime = currentTime + expiresIn * 1000;

      this.logger.log('PayPal Access Token retrieved successfully.');

      return newToken; // Trả về biến cục bộ chắc chắn là string
    } catch (error) {
      // ... Giữ nguyên phần catch debug của bạn ...
      this.logger.error(`PayPal Auth Error: ${error.message}`);
      throw new HttpException(
        'Could not authenticate with PayPal',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async captureOrder(orderId: string): Promise<any> {
    const accessToken = await this.getAccessToken();

    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.baseUrl}/v2/checkout/orders/${orderId}/capture`,
          {},
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
          },
        ),
      );
      this.logger.log(`Order ${orderId} captured successfully!`);
      return response.data;
    } catch (error) {
      this.logger.error(`Failed to capture order ${orderId}: ${error.message}`);
      throw error;
    }
  }
  /**
   * Khởi tạo Checkout Session (Order) và lấy Link Approval
   */
  // Trong PaypalService
  async createCheckoutSession(
    userId: string,
    email: string,
    amount: string,
    productId: string,
    quantity: number,
  ): Promise<{ checkout_url: string; order_id: string }> {
    const accessToken = await this.getAccessToken();
    const uniqueOrderId = `PAYPAL_${userId}_${Date.now()}`;

    // Đóng gói metadata vào custom_id để Webhook nhận lại
    const metadata = JSON.stringify({
      id: userId, // Dùng 'id' để khớp với Webhook Controller bạn đã viết
      email: email,
      productId: productId,
      quantity: quantity,
    });

    const payload = {
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: uniqueOrderId,
          custom_id: metadata, // PayPal giới hạn 127 ký tự, JSON này vừa đủ
          amount: {
            currency_code: 'USD',
            value: amount,
          },
          description: `Purchase ${productId} - Quantity: ${quantity}`,
        },
      ],
      application_context: {
        return_url: process.env.PAYPAL_RETURN_URL,
        cancel_url: process.env.PAYPAL_CANCEL_URL,
        brand_name: 'RENE VIDEO ENTERPRISE',
        user_action: 'PAY_NOW',
        shipping_preference: 'NO_SHIPPING',
      },
    };

    const response = await firstValueFrom(
      this.httpService.post(`${this.baseUrl}/v2/checkout/orders`, payload, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          'PayPal-Request-Id': uniqueOrderId,
        },
      }),
    );

    const approveLink = response.data.links.find(
      (l: any) => l.rel === 'approve',
    );

    return {
      checkout_url: approveLink.href,
      order_id: response.data.id,
    };
  }
}
