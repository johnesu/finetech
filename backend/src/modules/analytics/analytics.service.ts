import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getRevenue(startDate?: string, endDate?: string) {
    const dateFilter: any = {};
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.lte = new Date(endDate);
    }

    const [totalFees, feeByType] = await Promise.all([
      this.prisma.transaction.aggregate({
        where: { status: 'COMPLETED', ...dateFilter },
        _sum: { fee: true },
      }),
      this.prisma.transaction.groupBy({
        by: ['type'],
        where: { status: 'COMPLETED', ...dateFilter },
        _sum: { fee: true, amount: true },
        _count: true,
      }),
    ]);

    return {
      totalRevenue: totalFees._sum.fee?.toNumber() || 0,
      breakdown: feeByType.map((item) => ({
        type: item.type,
        volume: item._sum.amount?.toNumber() || 0,
        fees: item._sum.fee?.toNumber() || 0,
        count: item._count,
      })),
    };
  }

  async getUserGrowth(startDate?: string, endDate?: string) {
    const dateFilter: any = {};
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.lte = new Date(endDate);
    }

    const [totalUsers, statusDistribution, kycDistribution] = await Promise.all([
      this.prisma.user.count({ where: dateFilter }),
      this.prisma.user.groupBy({
        by: ['status'],
        _count: true,
      }),
      this.prisma.user.groupBy({
        by: ['kycLevel'],
        _count: true,
      }),
    ]);

    return {
      totalUsers,
      byStatus: statusDistribution.reduce((acc, curr) => {
        acc[curr.status] = curr._count;
        return acc;
      }, {} as Record<string, number>),
      byKycLevel: kycDistribution.reduce((acc, curr) => {
        acc[curr.kycLevel] = curr._count;
        return acc;
      }, {} as Record<string, number>),
    };
  }

  async getTransactionTrends(startDate?: string, endDate?: string) {
    const dateFilter: any = {};
    if (startDate || endDate) {
      dateFilter.createdAt = {};
      if (startDate) dateFilter.createdAt.gte = new Date(startDate);
      if (endDate) dateFilter.createdAt.lte = new Date(endDate);
    }

    const [total, volume, typeDistribution, statusDistribution, daily] = await Promise.all([
      this.prisma.transaction.count({ where: dateFilter }),
      this.prisma.transaction.aggregate({
        where: { ...dateFilter },
        _sum: { amount: true, fee: true },
      }),
      this.prisma.transaction.groupBy({
        by: ['type'],
        where: dateFilter,
        _count: true,
        _sum: { amount: true },
      }),
      this.prisma.transaction.groupBy({
        by: ['status'],
        where: dateFilter,
        _count: true,
      }),
      this.prisma.transaction.findMany({
        where: dateFilter,
        take: 30,
        orderBy: { createdAt: 'desc' },
        select: { amount: true, fee: true, type: true, status: true, createdAt: true },
      }),
    ]);

    return {
      totalTransactions: total,
      totalVolume: volume._sum.amount?.toNumber() || 0,
      totalFees: volume._sum.fee?.toNumber() || 0,
      byType: typeDistribution.reduce((acc, curr) => {
        acc[curr.type] = { count: curr._count, volume: curr._sum.amount?.toNumber() || 0 };
        return acc;
      }, {} as Record<string, { count: number; volume: number }>),
      byStatus: statusDistribution.reduce((acc, curr) => {
        acc[curr.status] = curr._count;
        return acc;
      }, {} as Record<string, number>),
      recentTrend: daily.map((t) => ({
        date: t.createdAt.toISOString().split('T')[0],
        amount: t.amount.toNumber(),
        type: t.type,
        status: t.status,
      })),
    };
  }

  async getComprehensiveReport(startDate?: string, endDate?: string) {
    const [revenue, userGrowth, transactions] = await Promise.all([
      this.getRevenue(startDate, endDate),
      this.getUserGrowth(startDate, endDate),
      this.getTransactionTrends(startDate, endDate),
    ]);

    return { revenue, userGrowth, transactions };
  }
}
