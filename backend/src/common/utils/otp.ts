import * as speakeasy from 'speakeasy';

export class OtpUtils {
  static generateSecret(): string {
    return speakeasy.generateSecret({ length: 20 }).base32;
  }

  static generateToken(secret: string): string {
    return speakeasy.totp({
      secret,
      encoding: 'base32',
      step: 300,
    });
  }

  static verifyToken(secret: string, token: string): boolean {
    return speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      step: 300,
      window: 1,
    });
  }

  static generateNumericOtp(length = 6): string {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < length; i++) {
      otp += digits.charAt(Math.floor(Math.random() * digits.length));
    }
    return otp;
  }
}
