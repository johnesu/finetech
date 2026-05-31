import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { SubmitKycDto } from './dto/submit-kyc.dto';
import { ReviewKycDto } from './dto/review-kyc.dto';
import { KycLevel } from '@prisma/client';

@Injectable()
export class KycService {
  constructor(private prisma: PrismaService) {}

  async submit(userId: string, dto: SubmitKycDto) {
    const existingPending = await this.prisma.kycDocument.findFirst({
      where: { userId, type: dto.type, status: 'PENDING' },
    });
    if (existingPending) {
      throw new BadRequestException('A pending document of this type already exists');
    }

    const doc = await this.prisma.kycDocument.create({
      data: {
        userId,
        type: dto.type,
        documentUrl: dto.documentUrl,
        status: 'PENDING',
      },
    });

    return doc;
  }

  async findAll(userId?: string) {
    const where = userId ? { userId } : {};
    return this.prisma.kycDocument.findMany({
      where,
      include: { user: { select: { id: true, firstName: true, lastName: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    const doc = await this.prisma.kycDocument.findUnique({
      where: { id },
      include: { user: { select: { id: true, firstName: true, lastName: true, email: true } } },
    });
    if (!doc) throw new NotFoundException('KYC document not found');
    return doc;
  }

  async review(id: string, adminId: string, dto: ReviewKycDto) {
    const doc = await this.prisma.kycDocument.findUnique({ where: { id } });
    if (!doc) throw new NotFoundException('KYC document not found');
    if (doc.status !== 'PENDING') throw new BadRequestException('Document is not pending review');

    const updated = await this.prisma.kycDocument.update({
      where: { id },
      data: {
        status: dto.status,
        rejectionReason: dto.rejectionReason,
        verifiedBy: adminId,
        verifiedAt: dto.status === 'VERIFIED' ? new Date() : null,
      },
    });

    if (dto.status === 'VERIFIED') {
      const allDocs = await this.prisma.kycDocument.findMany({
        where: { userId: doc.userId, status: 'VERIFIED' },
      });

      let kycLevel: KycLevel = 'BASIC';
      if (allDocs.length >= 3) {
        kycLevel = 'ADVANCED';
      } else if (allDocs.length >= 1) {
        kycLevel = 'VERIFIED';
      }

      await this.prisma.user.update({
        where: { id: doc.userId },
        data: { kycLevel, isVerified: true },
      });
    }

    return updated;
  }

  async getKycStatus(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { kycLevel: true, isVerified: true },
    });
    if (!user) throw new NotFoundException('User not found');

    const documents = await this.prisma.kycDocument.findMany({
      where: { userId },
      select: { id: true, type: true, status: true, rejectionReason: true, createdAt: true },
      orderBy: { createdAt: 'desc' },
    });

    return {
      kycLevel: user.kycLevel,
      isVerified: user.isVerified,
      documents,
    };
  }
}
