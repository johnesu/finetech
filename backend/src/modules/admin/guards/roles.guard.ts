import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ADMIN_ROLES_KEY } from '../decorators/roles.decorator';
import { PrismaService } from '../../../prisma.service';

@Injectable()
export class AdminRolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ADMIN_ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user || !user.id) {
      throw new ForbiddenException('Access denied');
    }

    const adminUser = await this.prisma.adminUser.findUnique({
      where: { id: user.id },
      include: { role: true },
    });

    if (!adminUser || !adminUser.isActive) {
      throw new ForbiddenException('Access denied');
    }

    const hasRole = requiredRoles.some((role) => adminUser.role.name === role);
    if (!hasRole) {
      throw new ForbiddenException('Insufficient permissions');
    }

    (user as any).adminRole = adminUser.role;
    return true;
  }
}
