import {
  Controller,
  Post,
  Body,
  Res,
  HttpStatus,
  HttpException,
  Logger,
} from '@nestjs/common';
import { PaypalService } from './paypal.service';
import { Response } from 'express';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('payments/paypal')
export class PaypalController {
  private readonly logger = new Logger(PaypalController.name);

  constructor(private readonly paypalService: PaypalService) {}

  @Post('create-session')
  @Public()
  async createSession(
    @Body()
    body: { productId: string; email: string; id: number; quantity?: number },
    @Res() res: Response,
  ) {
    const { productId, email, id, quantity = 1 } = body;

    // 1. Kiểm tra đầu vào cơ bản
    if (!productId || !email || !id) {
      throw new HttpException(
        'Missing required fields: id, email, or productId',
        HttpStatus.BAD_REQUEST,
      );
    }

    // 2. Bảng giá bảo mật (Price Matrix) - Server-side Only
    let unitPrice = '0.00';

    switch (productId) {
      // Gói Subscription
      case 'pdt_0Nb0FPg8CFyXRGtAX4DLx': // Pro Annual
        unitPrice = '182.00';
        break;
      case 'pdt_0Na3K9dsYSMrYXyXTTNJi': // Pro Monthly
        unitPrice = '19.00';
        break;
      case 'pdt_0Nb0FVCgjrFEEwKJImz0j': // Lite Annual
        unitPrice = '86.00';
        break;
      case 'pdt_0Nb0FZy4qmGV6p4Lo2r0Q': // Lite Monthly
        unitPrice = '9.00';
        break;

      // Các gói nạp Credit lẻ
      case 'pdt_0Nb0PR1eFvQ8jLU12NTxf':
        unitPrice = '5.00';
        break; // 500 credits
      case 'pdt_0Nb0PdYDweQoQ4h2lok1y':
        unitPrice = '10.00';
        break; // 1000 credits
      case 'pdt_0Nb0PjnIECM2uwpHACr12':
        unitPrice = '20.00';
        break; // 2000 credits
      case 'pdt_0Nb0Po0GrkEPpi1LOv6f5':
        unitPrice = '30.00';
        break; // 3000 credits
      case 'pdt_0Nb0PskWlDPnI9gZHQkxh':
        unitPrice = '50.00';
        break; // 5000 credits
      case 'pdt_0Nb0Py4ubjZ0g2XCDKts9':
        unitPrice = '100.00';
        break; // 10000 credits
      case 'pdt_0Nb0Q3k90srf0cjRw1Upa':
        unitPrice = '200.00';
        break; // 20000 credits
      case 'pdt_0Nb0QB5I920qWVFwdiUtp':
        unitPrice = '300.00';
        break; // 30000 credits
      case 'pdt_0Nb0QFl0yd9Yd4fXQROJH':
        unitPrice = '500.00';
        break; // 50000 credits

      default:
        this.logger.warn(`Unauthorized Product ID attempt: ${productId}`);
        throw new HttpException('Invalid Product ID', HttpStatus.BAD_REQUEST);
    }

    // 3. Tính toán tổng số tiền (Fix 2 chữ số thập phân cho PayPal)
    const totalAmount = (parseFloat(unitPrice) * quantity).toFixed(2);

    try {
      this.logger.log(
        `Creating PayPal session for User ${id} - Product ${productId}`,
      );

      // 4. Gọi service để tạo link (Lưu ý: truyền 'id' thay vì 'userId' để khớp với payload bạn gửi)
      const session = await this.paypalService.createCheckoutSession(
        id.toString(),
        email,
        totalAmount,
        productId,
        quantity,
      );

      return res.status(HttpStatus.OK).json({
        success: true,
        data: session,
      });
    } catch (error) {
      this.logger.error(`PayPal Session Creation Failed: ${error.message}`);
      throw new HttpException(
        error.message || 'Internal Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
