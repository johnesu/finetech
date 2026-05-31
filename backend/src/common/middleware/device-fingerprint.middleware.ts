import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as crypto from 'crypto';

@Injectable()
export class DeviceFingerprintMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction): void {
    const fingerprint = req.headers['x-device-fingerprint'] as string;
    if (fingerprint) {
      (req as any).deviceFingerprint = fingerprint;
    } else {
      const components = [
        req.headers['user-agent'] || '',
        req.headers['accept-language'] || '',
        req.headers['sec-ch-ua'] || '',
        req.ip || '',
      ];
      (req as any).deviceFingerprint = crypto
        .createHash('sha256')
        .update(components.join('|'))
        .digest('hex');
    }
    next();
  }
}
