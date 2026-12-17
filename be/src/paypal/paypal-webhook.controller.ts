import { Controller, Post, Req, Res, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { Public } from 'src/common/decorators/public.decorator';
import { DataSource } from 'typeorm';
import { Account } from 'src/account/account.entity';
import { PaypalService } from './paypal.service';

@Controller('webhooks/paypal')
export class PaypalWebhookController {
  private readonly logger = new Logger(PaypalWebhookController.name);

  constructor(
    private readonly dataSource: DataSource,
    private readonly paypalService: PaypalService,
  ) {}

  @Public()
  @Post()
  @Public()
  @Post()
  async handlePaypalWebhook(@Req() req: Request, @Res() res: Response) {
    const payload = req.body;

    // // --- ĐOẠN LOG TOÀN BỘ DỮ LIỆU ---
    // this.logger.log('--- START PAYPAL WEBHOOK PAYLOAD ---');
    // console.dir(payload, { depth: null, colors: true }); // Dùng console.dir để log object lồng nhau sâu
    // // Hoặc nếu bạn muốn log vào file/hệ thống log tập trung:
    // // this.logger.debug(JSON.stringify(payload, null, 2));
    // this.logger.log('--- END PAYPAL WEBHOOK PAYLOAD ---');

    // this.logger.log(
    //   `Received PayPal Webhook Type: ${payload.event_type} | Event ID: ${payload.id}`,
    // );

    try {
      switch (payload.event_type) {
        // Sự kiện quan trọng nhất: Tiền đã thực sự vào tài khoản
        case 'PAYMENT.CAPTURE.COMPLETED':
          await this.processSuccessfulPayment(payload.resource);
          break;

        // Sự kiện khi người dùng vừa nhấn nút "Pay Now" (Dùng để kiểm tra custom_id sớm)
        case 'CHECKOUT.ORDER.APPROVED':
          this.logger.log(
            `Order Approved by User. ID: ${payload.resource.id}. Initiating Capture...`,
          );

          // Gọi lệnh Capture thủ công từ Server
          const orderId = payload.resource.id;
          await this.paypalService.captureOrder(orderId);

          // Sau khi gọi hàm này, PayPal sẽ xử lý và gửi lại một Webhook mới
          // có loại là PAYMENT.CAPTURE.COMPLETED vào Server của bạn.
          break;

        case 'PAYMENT.CAPTURE.DENIED':
          this.logger.warn(
            `PayPal Payment capture denied for transaction: ${payload.resource?.id}`,
          );
          break;

        default:
          this.logger.log(`Unhandled PayPal event type: ${payload.event_type}`);
      }

      return res.status(HttpStatus.OK).send('Webhook processed successfully');
    } catch (error) {
      this.logger.error(`PayPal Webhook Processing Error: ${error.message}`);
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .send('Internal Server Error');
    }
  }

  /**
   * Core Business Logic: Xử lý cộng điểm và nâng cấp gói
   */
  private async processSuccessfulPayment(resource: any) {
    const captureId = resource.id;
    const customIdRaw = resource.custom_id;

    if (!customIdRaw) {
      this.logger.error(
        `Security/Logic Alert: Missing custom_id in PayPal capture ${captureId}. Cannot identify user.`,
      );
      return;
    }

    let metadata: {
      productId: string;
      email: string;
      id: string | number;
      quantity: number;
    };

    // Giải mã JSON được nhúng trong custom_id
    try {
      metadata = JSON.parse(customIdRaw);
    } catch (error) {
      this.logger.error(
        `Data Integrity Error: Invalid custom_id JSON format in capture ${captureId}. Raw: ${customIdRaw}`,
      );
      return;
    }

    const productId = metadata.productId;
    // Hỗ trợ cả hai key 'id' hoặc 'userId' để linh hoạt với dữ liệu Client gửi lên
    const userIdStr = metadata.id ? metadata.id.toString() : null;
    const quantity = metadata.quantity
      ? parseInt(metadata.quantity.toString(), 10)
      : 1;

    if (!userIdStr || !productId) {
      this.logger.error(
        `Missing required metadata (id or productId) in capture ${captureId}`,
      );
      return;
    }

    const userId = parseInt(userIdStr, 10);

    let baseCredits = 0;
    let newTier: string | null = null;
    let newBillingCycle: 'monthly' | 'annual' | null = null;
    let isSubscription = false;

    // Phân bổ logic dựa trên Product ID chuẩn xác
    switch (productId) {
      case 'pdt_0Nb0FPg8CFyXRGtAX4DLx':
        baseCredits = 800;
        newTier = 'pro';
        newBillingCycle = 'annual';
        isSubscription = true;
        break;
      case 'pdt_0Na3K9dsYSMrYXyXTTNJi':
        baseCredits = 800;
        newTier = 'pro';
        newBillingCycle = 'monthly';
        isSubscription = true;
        break;
      case 'pdt_0Nb0FVCgjrFEEwKJImz0j':
        baseCredits = 300;
        newTier = 'lite';
        newBillingCycle = 'annual';
        isSubscription = true;
        break;
      case 'pdt_0Nb0FZy4qmGV6p4Lo2r0Q':
        baseCredits = 300;
        newTier = 'lite';
        newBillingCycle = 'monthly';
        isSubscription = true;
        break;

      // Các gói nạp Credit lẻ
      case 'pdt_0Nb0PR1eFvQ8jLU12NTxf':
        baseCredits = 500;
        break;
      case 'pdt_0Nb0PdYDweQoQ4h2lok1y':
        baseCredits = 1000;
        break;
      case 'pdt_0Nb0PjnIECM2uwpHACr12':
        baseCredits = 2000;
        break;
      case 'pdt_0Nb0Po0GrkEPpi1LOv6f5':
        baseCredits = 3000;
        break;
      case 'pdt_0Nb0PskWlDPnI9gZHQkxh':
        baseCredits = 5000;
        break;
      case 'pdt_0Nb0Py4ubjZ0g2XCDKts9':
        baseCredits = 10000;
        break;
      case 'pdt_0Nb0Q3k90srf0cjRw1Upa':
        baseCredits = 20000;
        break;
      case 'pdt_0Nb0QB5I920qWVFwdiUtp':
        baseCredits = 30000;
        break;
      case 'pdt_0Nb0QFl0yd9Yd4fXQROJH':
        baseCredits = 50000;
        break;

      default:
        this.logger.warn(
          `Business Logic Warning: Unknown Product ID [${productId}] received in capture ${captureId}`,
        );
        return;
    }

    // Tính tổng Credits dựa trên số lượng (quantity) Client đã mua
    const totalCreditsToAdd = baseCredits * quantity;

    // Khởi tạo Transaction để đảm bảo tính toàn vẹn dữ liệu (Data Integrity)
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Sử dụng Pessimistic Write Lock: Cực kỳ quan trọng để ngăn chặn Race Condition
      // Nếu user spam click thanh toán hoặc có nhiều webhook đến cùng lúc, các request phải xếp hàng
      const account = await queryRunner.manager.findOne(Account, {
        where: { id: userId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!account) {
        throw new Error(
          `Critical: Account with ID ${userId} not found in database.`,
        );
      }

      if (!account) {
        throw new Error(
          `Critical: Account with ID ${userId} not found in database.`,
        );
      }

      // --- CƠ CHẾ KIỂM TRA TIER MỚI ---
      const isUpgradingSameTier =
        isSubscription &&
        account.tier === newTier &&
        account.billingCycle === newBillingCycle;

      if (isUpgradingSameTier) {
        this.logger.warn(
          `REDUNDANT: User ${userId} already has ${newTier} (${newBillingCycle}). Ignoring credits/tier update.`,
        );
        // Bạn có thể chọn trả về lỗi hoặc vẫn cho phép gia hạn thêm thời gian.
        // Nếu muốn chặn hoàn toàn để bảo vệ quyền lợi khách hàng (tránh mua nhầm):
        await queryRunner.rollbackTransaction();
        return;
      }

      // 1. Logic cộng Credits (Chỉ cộng nếu không phải mua trùng gói hiện tại)
      account.credits += totalCreditsToAdd;

      // 2. Cập nhật Subscription
      if (isSubscription && newTier && newBillingCycle) {
        // Nếu Tier cũ khác Tier mới, hoặc người dùng đang từ Free lên Paid
        account.tier = newTier;
        account.billingCycle = newBillingCycle;
        account.planStartDate = new Date();

        const expiresAt = new Date();
        expiresAt.setDate(
          expiresAt.getDate() + (newBillingCycle === 'annual' ? 365 : 30),
        );
        account.planExpiresAt = expiresAt;

        this.logger.log(
          `UPGRADE: User ${userId} to ${newTier}. New Expiry: ${account.planExpiresAt}`,
        );
      } else {
        // Logic cho gói nạp Credit lẻ (Add-on)
        this.logger.log(
          `ADD-ON: User ${userId} added ${totalCreditsToAdd} credits.`,
        );
      }

      await queryRunner.manager.save(Account, account);
      await queryRunner.commitTransaction();

      this.logger.log(
        `SUCCESS: PayPal Transaction ${captureId} thoroughly processed for User ${userId}`,
      );
    } catch (err) {
      this.logger.error(
        `Database Transaction Failed for account ${userId}. Rolling back. Reason: ${err.message}`,
      );
      await queryRunner.rollbackTransaction();
    } finally {
      // Giải phóng Connection Pool
      await queryRunner.release();
    }
  }
}
