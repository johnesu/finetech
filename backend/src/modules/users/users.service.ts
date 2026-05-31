import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { PasswordUtils } from '../../common/utils/password';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('Email already exists');
    }
    const passwordHash = await PasswordUtils.hash(dto.password);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        phone: dto.phone,
        passwordHash,
        firstName: dto.firstName,
        lastName: dto.lastName,
        status: dto.status || 'PENDING',
        kycLevel: dto.kycLevel || 'NONE',
      },
      select: {
        id: true,
        email: true,
        phone: true,
        firstName: true,
        lastName: true,
        status: true,
        kycLevel: true,
        isVerified: true,
        createdAt: true,
      },
    });
    return user;
  }

  async findAll(query: QueryUserDto) {
    const where: Prisma.UserWhereInput = {};
    const { search, status, kycLevel, isVerified, page, limit } = query;

    if (search) {
      where.OR = [
        { email: { contains: search, mode: 'insensitive' } },
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search } },
      ];
    }
    if (status) where.status = status;
    if (kycLevel) where.kycLevel = kycLevel;
    if (isVerified !== undefined) where.isVerified = isVerified;

    const skip = ((page || 1) - 1) * (limit || 20);
    const take = limit || 20;

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take,
        select: {
          id: true,
          email: true,
          phone: true,
          firstName: true,
          lastName: true,
          status: true,
          kycLevel: true,
          isVerified: true,
          twoFactorEnabled: true,
          lastLogin: true,
          createdAt: true,
          wallets: { select: { id: true, balance: true, currency: true, accountNumber: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users,
      meta: { total, page: page || 1, limit: limit || 20, totalPages: Math.ceil(total / (limit || 20)) },
    };
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        phone: true,
        firstName: true,
        lastName: true,
        status: true,
        kycLevel: true,
        isVerified: true,
        twoFactorEnabled: true,
        deviceFingerprint: true,
        lastLogin: true,
        createdAt: true,
        updatedAt: true,
        wallets: { select: { id: true, balance: true, currency: true, accountNumber: true, isActive: true } },
        kycDocuments: { select: { id: true, type: true, status: true, createdAt: true } },
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    if (dto.email && dto.email !== user.email) {
      const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
      if (existing) throw new ConflictException('Email already in use');
    }

    return this.prisma.user.update({
      where: { id },
      data: dto,
      select: {
        id: true,
        email: true,
        phone: true,
        firstName: true,
        lastName: true,
        status: true,
        kycLevel: true,
        isVerified: true,
        updatedAt: true,
      },
    });
  }

  async suspend(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return this.prisma.user.update({
      where: { id },
      data: { status: 'SUSPENDED' },
      select: { id: true, status: true, updatedAt: true },
    });
  }

  async activate(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return this.prisma.user.update({
      where: { id },
      data: { status: 'ACTIVE' },
      select: { id: true, status: true, updatedAt: true },
    });
  }

  async block(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return this.prisma.user.update({
      where: { id },
      data: { status: 'BLOCKED' },
      select: { id: true, status: true, updatedAt: true },
    });
  }

  async remove(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    await this.prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
    return { message: 'User deleted successfully' };
  }
}
