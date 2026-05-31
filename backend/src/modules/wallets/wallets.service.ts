import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CryptoUtils } from '../../common/utils/crypto';
import { CreateWalletDto } from './dto/create-wallet.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class WalletsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateWalletDto) {
    const user = await this.prisma.user.findUnique({ where: { id: dto.userId } });
    if (!user) throw new NotFoundException('User not found');

    const existing = await this.prisma.wallet.findFirst({
      where: { userId: dto.userId, currency: dto.currency || 'NGN' },
    });
    if (existing) throw new ConflictException('Wallet already exists for this currency');

    const wallet = await this.prisma.wallet.create({
      data: {
        userId: dto.userId,
        currency: dto.currency || 'NGN',
        accountNumber: dto.accountNumber || `202${dto.userId.replace(/-/g, '').slice(0, 8).toUpperCase()}`,
        balance: 0,
        ledgerBalance: 0,
      },
    });

    return wallet;
  }

  async findAll(userId?: string) {
    const where = userId ? { userId } : {};
    return this.prisma.wallet.findMany({
      where,
      include: { user: { select: { id: true, firstName: true, lastName: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const wallet = await this.prisma.wallet.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true } },
        transactions: { take: 10, orderBy: { createdAt: 'desc' } },
      },
    });
    if (!wallet) throw new NotFoundException('Wallet not found');
    return wallet;
  }

  async getBalance(id: string) {
    const wallet = await this.prisma.wallet.findUnique({
      where: { id },
      select: { id: true, balance: true, ledgerBalance: true, currency: true, accountNumber: true },
    });
    if (!wallet) throw new NotFoundException('Wallet not found');
    return wallet;
  }

  async credit(walletId: string, amount: number, reference: string, description?: string) {
    return this.prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({ where: { id: walletId } });
      if (!wallet) throw new NotFoundException('Wallet not found');
      if (!wallet.isActive) throw new BadRequestException('Wallet is inactive');

      await tx.wallet.update({
        where: { id: walletId },
        data: {
          balance: { increment: amount },
          ledgerBalance: { increment: amount },
        },
      });

      const txn = await tx.transaction.create({
        data: {
          reference,
          userId: wallet.userId,
          walletId,
          type: 'DEPOSIT',
          status: 'COMPLETED',
          amount,
          fee: 0,
          netAmount: amount,
          currency: wallet.currency,
          description: description || 'Wallet credit',
        },
      });

      return txn;
    });
  }

  async debit(walletId: string, amount: number, reference: string, description?: string, fee = 0) {
    return this.prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({ where: { id: walletId } });
      if (!wallet) throw new NotFoundException('Wallet not found');
      if (!wallet.isActive) throw new BadRequestException('Wallet is inactive');

      const totalDebit = amount + fee;
      if (wallet.balance.toNumber() < totalDebit) {
        throw new BadRequestException('Insufficient balance');
      }

      await tx.wallet.update({
        where: { id: walletId },
        data: {
          balance: { decrement: totalDebit },
          ledgerBalance: { decrement: totalDebit },
        },
      });

      const txn = await tx.transaction.create({
        data: {
          reference,
          userId: wallet.userId,
          walletId,
          type: 'WITHDRAWAL',
          status: 'COMPLETED',
          amount,
          fee,
          netAmount: amount - fee,
          currency: wallet.currency,
          description: description || 'Wallet debit',
        },
      });

      return txn;
    });
  }

  async transfer(fromWalletId: string, toWalletId: string, amount: number, description?: string) {
    return this.prisma.$transaction(async (tx) => {
      const fromWallet = await tx.wallet.findUnique({ where: { id: fromWalletId } });
      if (!fromWallet) throw new NotFoundException('Sender wallet not found');
      if (!fromWallet.isActive) throw new BadRequestException('Sender wallet is inactive');

      const toWallet = await tx.wallet.findUnique({ where: { id: toWalletId } });
      if (!toWallet) throw new NotFoundException('Receiver wallet not found');
      if (!toWallet.isActive) throw new BadRequestException('Receiver wallet is inactive');

      if (fromWallet.balance.toNumber() < amount) {
        throw new BadRequestException('Insufficient balance');
      }

      const reference = CryptoUtils.generateReference();

      await tx.wallet.update({
        where: { id: fromWalletId },
        data: { balance: { decrement: amount }, ledgerBalance: { decrement: amount } },
      });

      await tx.wallet.update({
        where: { id: toWalletId },
        data: { balance: { increment: amount }, ledgerBalance: { increment: amount } },
      });

      const debitTxn = await tx.transaction.create({
        data: {
          reference: `${reference}-DR`,
          userId: fromWallet.userId,
          walletId: fromWalletId,
          type: 'TRANSFER',
          status: 'COMPLETED',
          amount,
          fee: 0,
          netAmount: -amount,
          currency: fromWallet.currency,
          description: description || 'Transfer sent',
          senderId: fromWallet.userId,
          receiverId: toWallet.userId,
        },
      });

      await tx.transaction.create({
        data: {
          reference: `${reference}-CR`,
          userId: toWallet.userId,
          walletId: toWalletId,
          type: 'TRANSFER',
          status: 'COMPLETED',
          amount,
          fee: 0,
          netAmount: amount,
          currency: toWallet.currency,
          description: description || 'Transfer received',
          senderId: fromWallet.userId,
          receiverId: toWallet.userId,
        },
      });

      return debitTxn;
    });
  }
}
