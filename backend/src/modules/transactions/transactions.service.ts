import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CryptoUtils } from '../../common/utils/crypto';
import { CreateTransactionDto, ReverseTransactionDto } from './dto/create-transaction.dto';
import { QueryTransactionDto } from './dto/query-transaction.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTransactionDto) {
    const wallet = await this.prisma.wallet.findUnique({ where: { id: dto.walletId } });
    if (!wallet) throw new NotFoundException('Wallet not found');
    if (!wallet.isActive) throw new BadRequestException('Wallet is inactive');

    const reference = CryptoUtils.generateReference();
    const fee = dto.fee || 0;
    const netAmount = dto.type === 'WITHDRAWAL' ? -(dto.amount - fee) : dto.amount - fee;

    if (dto.type === 'WITHDRAWAL' && wallet.balance.toNumber() < dto.amount + fee) {
      throw new BadRequestException('Insufficient balance');
    }

    return this.prisma.$transaction(async (tx) => {
      if (dto.type === 'WITHDRAWAL' || dto.type === 'TRANSFER') {
        await tx.wallet.update({
          where: { id: dto.walletId },
          data: {
            balance: { decrement: dto.amount + fee },
            ledgerBalance: { decrement: dto.amount + fee },
          },
        });
      } else if (dto.type === 'DEPOSIT' || dto.type === 'REFUND') {
        await tx.wallet.update({
          where: { id: dto.walletId },
          data: {
            balance: { increment: dto.amount - fee },
            ledgerBalance: { increment: dto.amount - fee },
          },
        });
      }

      const transaction = await tx.transaction.create({
        data: {
          reference,
          userId: wallet.userId,
          walletId: dto.walletId,
          type: dto.type,
          status: 'COMPLETED',
          amount: dto.amount,
          fee,
          netAmount,
          currency: wallet.currency,
          description: dto.description,
          senderId: dto.senderId,
          receiverId: dto.receiverId,
          paymentMethod: dto.paymentMethod,
          metadata: dto.metadata || undefined,
        },
      });

      return transaction;
    });
  }

  async findAll(query: QueryTransactionDto) {
    const where: Prisma.TransactionWhereInput = {};
    const { search, type, status, walletId, userId, page, limit } = query;

    if (search) {
      where.OR = [
        { reference: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (type) where.type = type;
    if (status) where.status = status;
    if (walletId) where.walletId = walletId;
    if (userId) where.userId = userId;

    const skip = ((page || 1) - 1) * (limit || 20);
    const take = limit || 20;

    const [data, total] = await Promise.all([
      this.prisma.transaction.findMany({
        where,
        skip,
        take,
        include: {
          user: { select: { id: true, firstName: true, lastName: true, email: true } },
          wallet: { select: { id: true, currency: true, accountNumber: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.transaction.count({ where }),
    ]);

    return {
      data,
      meta: { total, page: page || 1, limit: limit || 20, totalPages: Math.ceil(total / (limit || 20)) },
    };
  }

  async findById(id: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true } },
        wallet: { select: { id: true, currency: true, accountNumber: true } },
        sender: { select: { id: true, firstName: true, lastName: true } },
        receiver: { select: { id: true, firstName: true, lastName: true } },
        fraudFlags: true,
      },
    });
    if (!transaction) throw new NotFoundException('Transaction not found');
    return transaction;
  }

  async findByReference(reference: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { reference },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true } },
        wallet: { select: { id: true, currency: true, accountNumber: true } },
      },
    });
    if (!transaction) throw new NotFoundException('Transaction not found');
    return transaction;
  }

  async reverse(id: string, dto: ReverseTransactionDto) {
    return this.prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.findUnique({ where: { id } });
      if (!transaction) throw new NotFoundException('Transaction not found');
      if (transaction.status !== 'COMPLETED') {
        throw new BadRequestException('Only completed transactions can be reversed');
      }

      const wallet = await tx.wallet.findUnique({ where: { id: transaction.walletId } });
      if (!wallet) throw new NotFoundException('Wallet not found');

      if (['DEPOSIT', 'REFUND'].includes(transaction.type)) {
        if (wallet.balance.toNumber() < transaction.amount.toNumber()) {
          throw new BadRequestException('Insufficient balance for reversal');
        }
        await tx.wallet.update({
          where: { id: transaction.walletId },
          data: {
            balance: { decrement: transaction.amount },
            ledgerBalance: { decrement: transaction.amount },
          },
        });
      } else {
        await tx.wallet.update({
          where: { id: transaction.walletId },
          data: {
            balance: { increment: transaction.amount },
            ledgerBalance: { increment: transaction.amount },
          },
        });
      }

      const reversed = await tx.transaction.update({
        where: { id },
        data: {
          status: 'REVERSED',
          reversalReason: dto.reason,
        },
      });

      const reversalRef = CryptoUtils.generateReference();
      await tx.transaction.create({
        data: {
          reference: reversalRef,
          userId: transaction.userId,
          walletId: transaction.walletId,
          type: 'REFUND',
          status: 'COMPLETED',
          amount: transaction.amount,
          fee: 0,
          netAmount: transaction.amount,
          currency: transaction.currency,
          description: `Reversal of ${transaction.reference}: ${dto.reason}`,
        },
      });

      return reversed;
    });
  }

  async getSummary(userId?: string) {
    const where = userId ? { userId } : {};

    const [totalTransactions, totalVolume, totalFees, typeAgg, statusAgg] = await Promise.all([
      this.prisma.transaction.count({ where }),
      this.prisma.transaction.aggregate({ where, _sum: { amount: true } }),
      this.prisma.transaction.aggregate({ where, _sum: { fee: true } }),
      this.prisma.transaction.groupBy({
        by: ['type'],
        where,
        _count: true,
        _sum: { amount: true },
      }),
      this.prisma.transaction.groupBy({
        by: ['status'],
        where,
        _count: true,
      }),
    ]);

    return {
      totalTransactions,
      totalVolume: totalVolume._sum.amount?.toNumber() || 0,
      totalFees: totalFees._sum.fee?.toNumber() || 0,
      byType: typeAgg.reduce((acc, curr) => {
        acc[curr.type] = { count: curr._count, volume: curr._sum.amount?.toNumber() || 0 };
        return acc;
      }, {} as Record<string, { count: number; volume: number }>),
      byStatus: statusAgg.reduce((acc, curr) => {
        acc[curr.status] = curr._count;
        return acc;
      }, {} as Record<string, number>),
    };
  }
}
