import {
  Controller,
  Post,
  Body,
  Res,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { Response } from 'express';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-session')
  @Public()
  async createSession(
    @Body()
    body: { productId: string; email: string; id: string; quantity?: number },
    @Res() res: Response,
  ) {
    const { productId, email, id, quantity } = body;

    if (!productId || !email || !id) {
      throw new HttpException(
        'Missing required fields',
        HttpStatus.BAD_REQUEST,
      );
    }

    const session = await this.paymentsService.createCheckoutSession(
      productId,
      quantity || 1,
      email,
      { userId: id.toString() },
    );

    return res.status(HttpStatus.OK).json(session);
  }
}
