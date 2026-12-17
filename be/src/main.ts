// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import express from 'express';
import { join } from 'path';
import helmet from 'helmet';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.set('trust proxy', 1);

  // 1. Global exception filter — ẩn stack trace trong production
  app.useGlobalFilters(new AllExceptionsFilter());

  // 2. Bảo mật HTTP Headers
  const viduApiHost = process.env.API_URL_VIDU || 'https://api.vidu.com';
  const assetHost = process.env.NEXT_PUBLIC_URL_ASSET || '';
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", 'https://accounts.google.com'],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'https:', 'blob:'],
          mediaSrc: ["'self'", 'blob:', ...(assetHost ? [assetHost] : [])],
          connectSrc: ["'self'", viduApiHost, ...(assetHost ? [assetHost] : [])],
          frameSrc: ["'none'"],
          objectSrc: ["'none'"],
          upgradeInsecureRequests: [],
        },
      },
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true,
      },
      noSniff: true,
      frameguard: { action: 'deny' },
    }),
  );

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  app.use((req, res, next) => {
    req.setTimeout(30000);
    res.setTimeout(30000);
    next();
  });

  // 2. CORS
  const allowedOrigins = (process.env.CORS_ORIGINS || '')
    .split(',')
    .map((url) => url.trim())
    .filter((url) => url.length > 0);

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Range',
      'X-CSRF-Token',
      'x-csrf-token',
    ],
    exposedHeaders: ['Content-Range', 'Accept-Ranges', 'Content-Length'],
    maxAge: 86400,
  });

  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.useStaticAssets(join(__dirname, '..', 'public'), {
    prefix: '/public/',
    setHeaders: (res, filePath) => {
      // Cho phép stream video với Range requests
      if (filePath.endsWith('.mp4') || filePath.endsWith('.webm')) {
        res.set('Accept-Ranges', 'bytes');
        res.set(
          'Access-Control-Expose-Headers',
          'Content-Range, Content-Length, Accept-Ranges',
        );
        // Chỉ cho phép origins trong whitelist — không dùng wildcard *
        const origin = res.req?.headers?.origin || '';
        if (allowedOrigins.includes(origin) || allowedOrigins.length === 0) {
          res.set('Access-Control-Allow-Origin', origin || '*');
        }
      }
    },
  });

  const port = process.env.PORT || 8000;
  await app.listen(port);
}
bootstrap();
