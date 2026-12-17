// src/common/middleware/csrf.middleware.ts
import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CsrfMiddleware implements NestMiddleware {
  constructor(private readonly configService: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction) {
    if (['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(req.method)) {
      return next();
    }

    const csrfCookie = req.cookies['csrf_token'];
    const csrfHeader = req.headers['x-csrf-token'];

    if (!csrfCookie || !csrfHeader) {
      throw new UnauthorizedException('CSRF token is required');
    }

    if (csrfCookie !== csrfHeader) {
      throw new UnauthorizedException('CSRF Token Mismatch');
    }
    try {
      const secret = this.configService.get<string>('JWT_CSRF_SECRET');
      if (!secret) {
        throw new UnauthorizedException('CSRF configuration error');
      }

      const payload = jwt.verify(csrfCookie, secret) as any;

      if (payload.type !== 'csrf') {
        throw new UnauthorizedException('Invalid CSRF token type');
      }

      const tokenAge = Date.now() - payload.timestamp;
      if (tokenAge > 3600000) {
        throw new UnauthorizedException('CSRF token expired');
      }
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new UnauthorizedException('CSRF token expired');
      } else if (error instanceof jwt.JsonWebTokenError) {
        throw new UnauthorizedException('Invalid CSRF token');
      }
      throw new UnauthorizedException('CSRF validation failed');
    }

    next();
  }
}
