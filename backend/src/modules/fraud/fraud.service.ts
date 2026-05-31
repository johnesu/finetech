import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { Prisma, FraudSeverity } from '@prisma/client';

@Injectable()
export class FraudService {
  private readonly logger = new Logger(FraudService.name);

  constructor(private prisma: PrismaService) {}

  async evaluateTransaction(transactionId: string): Promise<void> {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id: transactionId },
      include: { user: true, wallet: true },
    });
    if (!transaction) return;

    const flags: Array<{ rule: string; severity: FraudSeverity; metadata: any }> = [];

    // Rule 1: High amount transaction
    if (transaction.amount.toNumber() > 1000000) {
      flags.push({
        rule: 'high_amount',
        severity: 'HIGH',
        metadata: { amount: transaction.amount.toNumber(), threshold: 1000000 },
      });
    }

    // Rule 2: Rapid successive transactions
    const recentTxns = await this.prisma.transaction.count({
      where: {
        userId: transaction.userId,
        createdAt: { gte: new Date(Date.now() - 300000) },
        id: { not: transactionId },
      },
    });
    if (recentTxns > 5) {
      flags.push({
        rule: 'rapid_transactions',
        severity: 'MEDIUM',
        metadata: { count: recentTxns, window: '5 minutes' },
      });
    }

    // Rule 3: New user large transaction
    const userAge = Date.now() - transaction.user.createdAt.getTime();
    const userAgeDays = userAge / (1000 * 60 * 60 * 24);
    if (userAgeDays < 7 && transaction.amount.toNumber() > 500000) {
      flags.push({
        rule: 'new_user_large_txn',
        severity: 'HIGH',
        metadata: { userAgeDays, amount: transaction.amount.toNumber() },
      });
    }

    // Rule 4: Multiple failed attempts
    const failedAttempts = await this.prisma.transaction.count({
      where: {
        userId: transaction.userId,
        status: 'FAILED',
        createdAt: { gte: new Date(Date.now() - 3600000) },
      },
    });
    if (failedAttempts > 3) {
      flags.push({
        rule: 'multiple_failures',
        severity: 'MEDIUM',
        metadata: { failedCount: failedAttempts, window: '1 hour' },
      });
    }

    for (const flag of flags) {
      await this.prisma.fraudFlag.create({
        data: {
          transactionId,
          userId: transaction.userId,
          rule: flag.rule,
          severity: flag.severity,
          status: 'PENDING',
          metadata: flag.metadata,
        },
      });

      this.logger.warn(`Fraud flag [${flag.severity}] ${flag.rule} on txn ${transactionId}`);
    }
  }

  async findAll(query: {
    status?: string;
    severity?: string;
    userId?: string;
    page?: number;
    limit?: number;
  }) {
    const where: Prisma.FraudFlagWhereInput = {};
    if (query.status) where.status = query.status as any;
    if (query.severity) where.severity = query.severity as any;
    if (query.userId) where.userId = query.userId;

    const page = query.page || 1;
    const limit = query.limit || 20;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.fraudFlag.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ severity: 'desc' }, { createdAt: 'desc' }],
        include: {
          transaction: {
            select: { id: true, reference: true, amount: true, type: true, status: true, createdAt: true },
          },
          user: { select: { id: true, firstName: true, lastName: true, email: true } },
        },
      }),
      this.prisma.fraudFlag.count({ where }),
    ]);

    return {
      data,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async resolve(id: string, resolvedBy: string) {
    return this.prisma.fraudFlag.update({
      where: { id },
      data: { status: 'RESOLVED', resolvedBy, resolvedAt: new Date() },
    });
  }

  async investigate(id: string) {
    return this.prisma.fraudFlag.update({
      where: { id },
      data: { status: 'INVESTIGATING' },
    });
  }
}
