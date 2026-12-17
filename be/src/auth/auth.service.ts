//src/auth/auth.service.ts
import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
  ConflictException,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from 'src/account/account.entity';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Response, CookieOptions } from 'express';
import * as argon2 from 'argon2';
import axios from 'axios';
import { RegisterDto, LoginDto } from './auth.dto';
import { DeepPartial } from 'typeorm';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Account)
    private readonly accountRepo: Repository<Account>,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    @InjectQueue('mail-queue') private mailQueue: Queue,
  ) {}

  private get PlanKeysForNewUser(): string {
    return this.config.get<string>('NEW_USER_PLAN_KEY', 'free');
  }

  private get BillingCyclesForNewUser(): string {
    return this.config.get<string>('NEW_USER_BILLING_CYCLE', 'none');
  }

  private get AutoRenewOptionsForNewUser(): boolean {
    return this.config.get<boolean>('NEW_USER_IS_AUTO_RENEW', false);
  }

  private get CreditsForNewUser(): number {
    return this.config.get<number>('NEW_USER_CREDITS', 60);
  }

  private get isProd(): boolean {
    return this.config.get<string>('NODE_ENV') === 'production';
  }

  async getTokens(userId: number, email: string) {
    const [at, rt] = await Promise.all([
      this.jwtService.signAsync(
        { sub: userId, email, type: 'access' },
        {
          secret: this.config.get<string>('JWT_ACCESS_SECRET'),
          expiresIn: '15m',
        },
      ),
      this.jwtService.signAsync(
        { sub: userId, email, type: 'refresh' },
        {
          secret: this.config.get<string>('JWT_REFRESH_SECRET'),
          expiresIn: '30d',
        },
      ),
    ]);
    return { accessToken: at, refreshToken: rt };
  }

  async setAuthCookies(
    res: Response,
    tokens: { accessToken: string; refreshToken: string },
  ) {
    const commonOptions: CookieOptions = {
      httpOnly: true,
      secure: this.isProd,
      sameSite: this.isProd ? 'none' : 'lax',
      path: '/',
    };

    res.cookie('access_token', tokens.accessToken, {
      ...commonOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('refresh_token', tokens.refreshToken, {
      ...commonOptions,
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    const csrfToken = await this.jwtService.signAsync(
      { type: 'csrf', timestamp: Date.now() },
      {
        secret: this.config.get<string>('JWT_CSRF_SECRET'),
        expiresIn: '24h',
      },
    );

    res.cookie('csrf_token', csrfToken, {
      ...commonOptions,
      httpOnly: false,
    } as CookieOptions);
  }

  private async generateUsername(fullName: string): Promise<string> {
    const nonAccentName = fullName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/\s+/g, '')
      .toLowerCase();

    let userName: string = '';
    let isExisted = true;
    let attempts = 0;
    const MAX_ATTEMPTS = 15;

    while (isExisted && attempts < MAX_ATTEMPTS) {
      attempts++;
      const randomDigits = Math.floor(1000 + Math.random() * 900000);
      userName = `${nonAccentName}${randomDigits}`;

      const user = await this.accountRepo.findOne({
        where: { userName },
        select: ['id'],
      });

      if (!user) {
        isExisted = false;
      }
    }

    if (isExisted) {
      // Fallback: dùng timestamp làm suffix
      userName = `${nonAccentName}${Date.now()}`;
    }

    return userName;
  }

  async sendRegisterCode(email: string) {
    const existing = await this.accountRepo.findOne({ where: { email } });

    if (existing && existing.password) {
      throw new ConflictException('This email is already registered and verified');
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000);

    if (existing) {
      await this.accountRepo.update(existing.id, {
        verificationCode: code,
        verificationExpires: expires,
      });
    } else {
      await this.accountRepo.save(
        this.accountRepo.create({
          email,
          verificationCode: code,
          verificationExpires: expires,
        }),
      );
    }

    try {
      const subject = `[${code}] - Verification Code for Your OMni AI Account`;
      const html = `Hello there!,<br><br>
Welcome aboard! We're thrilled to have you with us at OMni AI. To validate your email address and finalize your signup process, we've generated a verification code.
<br>
<h3>Verification code: <span style="color: #4285F4;">${code}</span></h3>
<p>
And please note:<br>
<ul>
<li>This code will expire in 5 minutes.</li>
<li>Please don't share this code with others. Our staff will never request this code from you.</li>
</ul>
<br>
Input this code to start using our services. If this request wasn't initiated by you, feel free to disregard this email or get in touch with our support team at support@pollo.ai right away.
<br><br>
Keep exploring!
<br><br>
Best wishes,
<br><br>
The OMni AI Team </p>`;

      await this.mailQueue.add(
        'send-verification',
        {
          email,
          subject,
          html,
        },
        {
          removeOnComplete: true,
          attempts: 3,
          backoff: 5000,
        },
      );

      return { message: 'Verification code is being sent to your email' };
    } catch (error) {
      throw new InternalServerErrorException('Failed to send email, please try again');
    }
  }

  async verifyCode(email: string, code: string) {
    const user = await this.accountRepo.findOne({ where: { email } });

    if (!user) throw new BadRequestException('Email does not exist');
    if (user.verificationCode !== code)
      throw new BadRequestException('Invalid verification code');
    if (!user.verificationExpires || new Date() > user.verificationExpires) {
      throw new BadRequestException('Verification code has expired');
    }

    return { valid: true };
  }

  async register(dto: RegisterDto, code: string, res: Response) {
    const user = await this.accountRepo.findOne({
      where: { email: dto.email },
    });

    if (!user) throw new UnauthorizedException('Invalid request');

    if (user.verificationCode !== code) {
      throw new BadRequestException('Incorrect verification code');
    }

    if (!user.verificationExpires || new Date() > user.verificationExpires) {
      throw new BadRequestException('Verification code has expired');
    }

    const userName = await this.generateUsername(
      `${dto.firstName} ${dto.lastName}`,
    );
    const fullName = `${dto.firstName} ${dto.lastName}`.trim();
    const hashedPassword = await argon2.hash(dto.password);

    await this.accountRepo.update(user.id, {
      password: hashedPassword,
      fullName: fullName,
      userName: userName,
      firstName: dto.firstName,
      lastName: dto.lastName,
      verificationCode: null,
      verificationExpires: null,
      credits: this.CreditsForNewUser,
      tier: this.PlanKeysForNewUser,
      billingCycle: this.BillingCyclesForNewUser,
      isAutoRenew: this.AutoRenewOptionsForNewUser,
    });

    const tokens = await this.getTokens(user.id, user.email);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    await this.setAuthCookies(res, tokens);

    return {
      message: 'Registration successful',
      user: {
        id: user.id,
        email: user.email,
        fullName: fullName,
        userName: userName,
        firstName: dto.firstName,
        lastName: dto.lastName,
        avatar: user.avatar,
        credits: this.CreditsForNewUser,
        tier: this.PlanKeysForNewUser,
        billingCycle: this.BillingCyclesForNewUser,
        isAutoRenew: this.AutoRenewOptionsForNewUser,
      },
    };
  }

  async login(dto: LoginDto, res: Response) {
    const user = await this.accountRepo.findOne({
      where: { email: dto.email },
    });
    if (!user || !user.password)
      throw new UnauthorizedException('Invalid login credentials');

    const isMatch = await argon2.verify(user.password, dto.password);
    if (!isMatch)
      throw new UnauthorizedException('Invalid login credentials');

    const tokens = await this.getTokens(user.id, user.email);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    await this.setAuthCookies(res, tokens);

    return {
      message: 'Login successful',
      user: {
        id: user.id,
        fullName: user.fullName,
        userName: user.userName,
        firstName: user.firstName,
        lastName: user.lastName,
        credits: user.credits,
        email: user.email,
        avatar: user.avatar,
        tier: user.tier,
        billingCycle: user.billingCycle,
        isAutoRenew: user.isAutoRenew,
      },
    };
  }

  async refreshTokens(userId: number, rt: string, res: Response) {
    const user = await this.accountRepo.findOne({
      where: { id: userId },
    });

    if (!user || !user.refreshToken) {
      await this.accountRepo.update(userId, { refreshToken: null });
      throw new ForbiddenException('Access Denied');
    }

    const rtMatches = await argon2.verify(user.refreshToken, rt);

    if (!rtMatches) {
      await this.accountRepo.update(userId, { refreshToken: null });
      throw new ForbiddenException('Invalid Refresh Token');
    }

    const tokens = await this.getTokens(user.id, user.email);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    await this.setAuthCookies(res, tokens);

    return { success: true };
  }

  async logout(userId: number, res: Response) {
    await this.accountRepo.update(userId, { refreshToken: null });

    const clearOptions: CookieOptions = {
      path: '/',
      secure: this.isProd,
      sameSite: this.isProd ? 'none' : 'lax',
    };

    res.clearCookie('access_token', clearOptions);
    res.clearCookie('refresh_token', clearOptions);
    res.clearCookie('csrf_token', clearOptions);

    return { message: 'Logout successful' };
  }

  async updateRefreshToken(userId: number, rt: string) {
    const hash = await argon2.hash(rt);
    await this.accountRepo.update(userId, { refreshToken: hash });
  }

  async googleLogin(token: string, res: Response) {
    if (!token) {
      throw new UnauthorizedException('Token is required');
    }

    try {
      const { data } = await axios.get(
        'https://www.googleapis.com/oauth2/v3/userinfo',
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const googleAvatar = data.picture;

      if (!data.email) {
        throw new UnauthorizedException('Google account must have an email');
      }

      let user = await this.accountRepo.findOneBy({ email: data.email });

      if (!user) {
        const firstName = data.given_name || '';
        const lastName = data.family_name || '';
        const fullName = data.name || `${firstName} ${lastName}`.trim();

        const userName = await this.generateUsername(fullName);

        const newUserProfile: DeepPartial<Account> = {
          email: data.email,
          firstName: firstName,
          lastName: lastName,
          fullName: fullName,
          userName: userName,
          googleId: data.sub,
          avatar: googleAvatar,
          credits: this.CreditsForNewUser,
          tier: this.PlanKeysForNewUser,
          billingCycle: this.BillingCyclesForNewUser,
          isAutoRenew: this.AutoRenewOptionsForNewUser,
        };

        const createdAccount = this.accountRepo.create(newUserProfile);
        user = await this.accountRepo.save(createdAccount);
      } else {
        if (user.avatar !== googleAvatar) {
          await this.accountRepo.update(user.id, { avatar: googleAvatar });
          user.avatar = googleAvatar;
        }
      }

      if (!user) {
        throw new UnauthorizedException('Failed to initialize account');
      }

      const tokens = await this.getTokens(user.id, user.email);
      await this.updateRefreshToken(user.id, tokens.refreshToken);
      await this.setAuthCookies(res, tokens);

      return {
        message: 'Google login success',
        user: {
          id: user.id,
          fullName: user.fullName,
          userName: user.userName,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar,
          credits: user.credits,
          tier: user.tier,
          billingCycle: user.billingCycle,
          isAutoRenew: user.isAutoRenew,
        },
      };
    } catch (e) {
      console.error('Google Auth Error:', e.response?.data || e.message);
      throw new UnauthorizedException('Google authentication failed');
    }
  }

  async getUserProfile(userId: number) {
    const user = await this.accountRepo.findOne({
      where: { id: userId },
      select: [
        'id',
        'fullName',
        'userName',
        'firstName',
        'lastName',
        'email',
        'phone',
        'credits',
        'avatar',
        'tier',
        'billingCycle',
        'isAutoRenew',
      ],
    });

    if (!user) throw new UnauthorizedException('User does not exist');
    return user;
  }
}
