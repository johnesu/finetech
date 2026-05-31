import { Injectable, UnauthorizedException, ConflictException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma.service';
import { PasswordUtils } from '../../common/utils/password';

@Injectable()
export class AdminService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const admin = await this.prisma.adminUser.findUnique({
      where: { email },
      include: { role: true },
    });

    if (!admin || !admin.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await PasswordUtils.compare(password, admin.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    await this.prisma.adminUser.update({
      where: { id: admin.id },
      data: { lastLogin: new Date() },
    });

    const token = this.jwtService.sign({
      sub: admin.id,
      email: admin.email,
      role: admin.role.name,
      isAdmin: true,
    });

    return {
      accessToken: token,
      admin: {
        id: admin.id,
        email: admin.email,
        firstName: admin.firstName,
        lastName: admin.lastName,
        role: admin.role.name,
      },
    };
  }

  async getDashboardStats() {
    const [
      totalUsers,
      activeUsers,
      pendingKyc,
      totalTransactions,
      totalVolume,
      totalWallets,
      totalCards,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.user.count({ where: { status: 'ACTIVE' } }),
      this.prisma.kycDocument.count({ where: { status: 'PENDING' } }),
      this.prisma.transaction.count(),
      this.prisma.transaction.aggregate({ _sum: { amount: true } }),
      this.prisma.wallet.count(),
      this.prisma.card.count(),
    ]);

    const recentTransactions = await this.prisma.transaction.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { firstName: true, lastName: true, email: true } },
      },
    });

    return {
      users: { total: totalUsers, active: activeUsers },
      kyc: { pending: pendingKyc },
      transactions: {
        total: totalTransactions,
        volume: totalVolume._sum.amount?.toNumber() || 0,
        recent: recentTransactions,
      },
      wallets: { total: totalWallets },
      cards: { total: totalCards },
    };
  }

  async createAdmin(dto: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    roleId: string;
  }) {
    const existing = await this.prisma.adminUser.findUnique({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Admin email already exists');

    const passwordHash = await PasswordUtils.hash(dto.password);

    return this.prisma.adminUser.create({
      data: {
        email: dto.email,
        passwordHash,
        firstName: dto.firstName,
        lastName: dto.lastName,
        roleId: dto.roleId,
      },
      select: { id: true, email: true, firstName: true, lastName: true, roleId: true, isActive: true },
    });
  }

  async listAdmins() {
    return this.prisma.adminUser.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        isActive: true,
        lastLogin: true,
        createdAt: true,
        role: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async toggleAdminStatus(id: string) {
    const admin = await this.prisma.adminUser.findUnique({ where: { id } });
    if (!admin) throw new NotFoundException('Admin not found');

    return this.prisma.adminUser.update({
      where: { id },
      data: { isActive: !admin.isActive },
      select: { id: true, email: true, isActive: true },
    });
  }
}
