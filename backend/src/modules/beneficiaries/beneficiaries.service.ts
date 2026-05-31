import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class BeneficiariesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: {
    name: string;
    accountNumber: string;
    bankCode: string;
    bankName: string;
    email?: string;
    phone?: string;
    isFavorite?: boolean;
  }) {
    const existing = await this.prisma.beneficiary.findFirst({
      where: { userId, accountNumber: dto.accountNumber, bankCode: dto.bankCode },
    });
    if (existing) throw new ConflictException('Beneficiary already exists');

    return this.prisma.beneficiary.create({
      data: { ...dto, userId },
    });
  }

  async findAll(userId: string, search?: string) {
    const where: Prisma.BeneficiaryWhereInput = { userId };
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { accountNumber: { contains: search } },
        { bankName: { contains: search, mode: 'insensitive' } },
      ];
    }
    return this.prisma.beneficiary.findMany({
      where,
      orderBy: [{ isFavorite: 'desc' }, { name: 'asc' }],
    });
  }

  async findById(id: string, userId: string) {
    const beneficiary = await this.prisma.beneficiary.findFirst({
      where: { id, userId },
    });
    if (!beneficiary) throw new NotFoundException('Beneficiary not found');
    return beneficiary;
  }

  async update(id: string, userId: string, dto: Partial<{
    name: string;
    accountNumber: string;
    bankCode: string;
    bankName: string;
    email: string;
    phone: string;
    isFavorite: boolean;
  }>) {
    const beneficiary = await this.prisma.beneficiary.findFirst({ where: { id, userId } });
    if (!beneficiary) throw new NotFoundException('Beneficiary not found');

    return this.prisma.beneficiary.update({
      where: { id },
      data: dto,
    });
  }

  async toggleFavorite(id: string, userId: string) {
    const beneficiary = await this.prisma.beneficiary.findFirst({ where: { id, userId } });
    if (!beneficiary) throw new NotFoundException('Beneficiary not found');

    return this.prisma.beneficiary.update({
      where: { id },
      data: { isFavorite: !beneficiary.isFavorite },
    });
  }

  async remove(id: string, userId: string) {
    const beneficiary = await this.prisma.beneficiary.findFirst({ where: { id, userId } });
    if (!beneficiary) throw new NotFoundException('Beneficiary not found');

    await this.prisma.beneficiary.delete({ where: { id } });
    return { message: 'Beneficiary removed successfully' };
  }
}
