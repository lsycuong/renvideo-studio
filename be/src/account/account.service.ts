//src/account/account.service
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from './account.entity';
import * as nodemailer from 'nodemailer';
import { v4 as uuidv4 } from 'uuid';
import * as argon2 from 'argon2';
import { UserDto } from './user.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AccountService {
  private transporter: nodemailer.Transporter;

  constructor(
    @InjectRepository(Account)
    private readonly accountRepository: Repository<Account>,
    private readonly configService: ConfigService,
  ) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('MAIL_HOST', 'smtp.gmail.com'),
      port: this.configService.get<number>('MAIL_PORT', 465),
      secure: this.configService.get<number>('MAIL_PORT', 465) === 465,
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASS'),
      },
    });
  }

  async findAll(): Promise<UserDto[]> {
    const accounts = await this.accountRepository.find();
    return accounts.map((acc) => this.mapToUserDto(acc));
  }

  async findOne(id: number): Promise<UserDto> {
    const account = await this.accountRepository.findOne({ where: { id } });
    if (!account)
      throw new NotFoundException(`User với ID ${id} không tồn tại`);
    return this.mapToUserDto(account);
  }

  async changePassword(userId: number, newPass: string) {
    if (newPass.length < 6)
      throw new BadRequestException('Mật khẩu tối thiểu 6 ký tự');

    const hashedPassword = await argon2.hash(newPass);
    await this.accountRepository.update(userId, {
      password: hashedPassword,
      updatePass: new Date(),
      refreshToken: null,
    });
    return { message: 'Đổi mật khẩu thành công' };
  }

  async resetPasswordByEmail(email: string) {
    const account = await this.accountRepository.findOne({ where: { email } });
    if (!account)
      throw new NotFoundException('Email không tồn tại trong hệ thống');

    const token = uuidv4();
    await this.accountRepository.update(account.id, { forgotToken: token });

    const clientUrl = this.configService.get<string>('CLIENT_URL');
    const resetLink = `${clientUrl}/pages/change?email=${email}&token=${token}`;
    try {
      const subject = 'Khôi phục mật khẩu tài khoản';
      const html = `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #333;">Yêu cầu đặt lại mật khẩu</h2>
          <p>Chào bạn, chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn.</p>
          <p>Nhấn vào nút bên dưới để tiến hành (Link có hiệu lực trong thời gian ngắn):</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetLink}" style="background-color: #007bff; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Đặt lại mật khẩu</a>
          </div>
          <p style="color: #777; font-size: 12px;">Nếu bạn không yêu cầu, vui lòng bỏ qua email này hoặc liên hệ hỗ trợ nếu cần thiết.</p>
        </div>
      `;
      await this.sendMail(email, subject, html);
    } catch (error) {
      console.error('Send mail error:', error); // Log lỗi ra server
      throw new InternalServerErrorException('Không thể gửi email lúc này');
    }

    return { message: 'Link khôi phục đã được gửi tới email của bạn' };
  }

  async resetPasswordByToken(email: string, token: string, newPass: string) {
    const account = await this.accountRepository.findOne({
      where: { email, forgotToken: token },
    });

    if (!account)
      throw new BadRequestException('Token không hợp lệ hoặc đã hết hạn');

    const hashedPassword = await argon2.hash(newPass);

    await this.accountRepository.update(account.id, {
      password: hashedPassword,
      forgotToken: '',
      updatePass: new Date(),
    });

    return { message: 'Đặt lại mật khẩu thành công' };
  }

  async delete(id: number): Promise<void> {
    const result = await this.accountRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(
        `Không tìm thấy tài khoản với ID ${id} để xóa`,
      );
    }
  }

  private mapToUserDto(account: Account): UserDto {
    return {
      id: account.id,
      fullName: account.fullName,
      userName: account.userName,
      firstName: account.firstName,
      lastName: account.lastName,
      email: account.email,
      phone: account.phone,
      credits: account.credits,
      avatar: account.avatar,
      tier: account.tier,
      billingCycle: account.billingCycle,
      isAutoRenew: account.isAutoRenew,
    };
  }

  public async sendMail(email: string, subject: string, html: string) {
    const mailFrom = this.configService.get<string>(
      'MAIL_FROM',
      `Support <${this.configService.get<string>('MAIL_USER')}>`,
    );
    return await this.transporter.sendMail({
      from: mailFrom,
      to: email,
      subject: subject,
      html: html,
    });
  }
}
