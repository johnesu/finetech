import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../../prisma.service';
import { OtpUtils } from '../../../common/utils/otp';

@Injectable()
export class OtpGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const otpToken = request.headers['x-otp-token'] as string;

    if (!otpToken) {
      throw new UnauthorizedException('OTP token required');
    }

    const user = request.user;
    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }

    const dbUser = await this.prisma.user.findUnique({
      where: { id: user.id },
      select: { twoFactorSecret: true },
    });

    if (!dbUser?.twoFactorSecret) {
      throw new UnauthorizedException('2FA not configured');
    }

    const isValid = OtpUtils.verifyToken(dbUser.twoFactorSecret, otpToken);
    if (!isValid) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    return true;
  }
}
