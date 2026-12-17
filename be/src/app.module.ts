//src/app.module
import {
  Module,
  NestModule,
  MiddlewareConsumer,
  RequestMethod,
} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { BullModule } from '@nestjs/bullmq';
import { AccountModule } from './account/account.module';
import { AuthModule } from './auth/auth.module';
import { UploadsModule } from './uploads/uploads.module';
import { AtGuard } from './common/guards/at.guard';
import { CsrfMiddleware } from './common/middleware/csrf.middleware';
import { IpWhitelistMiddleware } from './common/middleware/ip-whitelist.middleware';
import { PlanModule } from './plan/plan.module';
import { CreditPacksModule } from './credit-packs/credit-packs.module';
import { PaymentsModule } from './payments/payments.module';
import { GenerateModule } from './generate/generate.module';
import { PaypalModule } from './paypal/paypal.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_ACCESS_SECRET'),
        signOptions: { expiresIn: '15m' },
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          type: 'postgres',
          host: config.get<string>('DB_HOST'),
          port: config.get<number>('DB_PORT', 5432),
          username: config.get<string>('DB_USER'),
          password: config.get<string>('DB_PASSWORD'),
          database: config.get<string>('DB_NAME'),
          autoLoadEntities: true,
          synchronize: config.get<string>('NODE_ENV') !== 'production',
          ssl: false,
          extra: {
            ssl: false,
          },
        };
      },
    }),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          ttl: config.get<number>('THROTTLE_TTL', 60000),
          limit: config.get<number>('THROTTLE_LIMIT', 100),
        },
      ],
    }),
    BullModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        connection: {
          host: configService.get('REDIS_HOST', 'localhost'),
          port: configService.get('REDIS_PORT', 6379),
        },
      }),
      inject: [ConfigService],
    }),
    UploadsModule,
    GenerateModule,
    AccountModule,
    AuthModule,
    PlanModule,
    CreditPacksModule,
    PaymentsModule,
    PaypalModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AtGuard,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CsrfMiddleware)
      .exclude(
        // Auth routes & public reset — không có access_token khi gọi
        { path: 'auth/login', method: RequestMethod.POST },
        { path: 'auth/send-code', method: RequestMethod.POST },
        { path: 'auth/verify-code', method: RequestMethod.POST },
        { path: 'auth/register', method: RequestMethod.POST },
        { path: 'auth/google-login', method: RequestMethod.POST },
        { path: 'auth/refresh', method: RequestMethod.POST },
        { path: 'account/forgot', method: RequestMethod.POST },
        { path: 'account/reset-password-by-token', method: RequestMethod.POST },

        // Webhook từ 3rd party — họ không có CSRF token
        { path: 'webhooks/dodo', method: RequestMethod.POST },
        { path: 'webhooks/paypal', method: RequestMethod.POST },

        // GET routes không cần CSRF (chỉ read)
        { path: 'plans', method: RequestMethod.GET },
        { path: 'plans/:key', method: RequestMethod.GET },
        { path: 'credit-packs/list', method: RequestMethod.GET },

        // Callback từ Vidu — external POST
        { path: 'generate/tasks/callback', method: RequestMethod.POST },

        // Static files
        'public/*path',
      )
      .forRoutes({ path: '*path', method: RequestMethod.ALL });

    const sensitiveRoutes = ['admin/*path', 'account/all'];
    consumer.apply(IpWhitelistMiddleware).forRoutes(...sensitiveRoutes);
  }
}
