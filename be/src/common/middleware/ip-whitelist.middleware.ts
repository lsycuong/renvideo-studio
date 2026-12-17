import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class IpWhitelistMiddleware implements NestMiddleware {
  constructor(private config: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const whitelist = this.config
      .get<string>('IP_WHITELIST', '127.0.0.1,::1')
      .split(',')
      .map((ip) => ip.trim());

    const clientIp = req.ip || '';
    const normalizedIp = clientIp.replace(/^::ffff:/, '');

    if (!whitelist.includes(normalizedIp)) {
      console.warn(
        `[Security] Blocked access to Admin/Account from IP: ${normalizedIp}`,
      );
      throw new ForbiddenException('Access Denied');
    }

    next();
  }
}
