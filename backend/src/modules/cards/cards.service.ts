import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { CryptoUtils } from '../../common/utils/crypto';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import * as crypto from 'crypto';

@Injectable()
export class CardsService {
  constructor(private prisma: PrismaService) {}

  private generateCardNumber(brand: string): string {
    const prefix = brand === 'VISA' ? '4' : '5';
    const random = crypto.randomBytes(6).toString('hex').slice(0, 14);
    const number = `${prefix}${random}`;
    return number.replace(/(.{4})/g, '$1 ').trim();
  }

  private generateCvv(): string {
    return crypto.randomInt(100, 999).toString();
  }

  async create(userId: string, dto: CreateCardDto) {
    const wallet = await this.prisma.wallet.findUnique({ where: { id: dto.walletId } });
    if (!wallet) throw new NotFoundException('Wallet not found');
    if (wallet.userId !== userId) throw new BadRequestException('Wallet does not belong to user');

    const cardNumber = this.generateCardNumber(dto.brand);
    const cvv = this.generateCvv();
    const expiryMonth = new Date().getMonth() + 1;
    const expiryYear = new Date().getFullYear() + 3;

    const card = await this.prisma.card.create({
      data: {
        userId,
        walletId: dto.walletId,
        cardNumber: CryptoUtils.encrypt(cardNumber),
        cardholderName: 'Cardholder',
        expiryMonth,
        expiryYear,
        cvv: CryptoUtils.encrypt(cvv),
        cardType: dto.cardType,
        brand: dto.brand,
        spendingLimit: dto.spendingLimit || null,
        isInternational: dto.isInternational || false,
        isOnline: dto.isOnline ?? true,
      },
    });

    return {
      ...card,
      cardNumber: CryptoUtils.maskCardNumber(cardNumber),
      cvv: '***',
    };
  }

  async findAll(userId?: string) {
    const where = userId ? { userId } : {};
    const cards = await this.prisma.card.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return cards.map((card) => ({
      ...card,
      cardNumber: CryptoUtils.maskCardNumber(CryptoUtils.decrypt(card.cardNumber)),
      cvv: '***',
    }));
  }

  async findById(id: string) {
    const card = await this.prisma.card.findUnique({ where: { id } });
    if (!card) throw new NotFoundException('Card not found');
    return {
      ...card,
      cardNumber: CryptoUtils.maskCardNumber(CryptoUtils.decrypt(card.cardNumber)),
      cvv: '***',
    };
  }

  async update(id: string, dto: UpdateCardDto) {
    const card = await this.prisma.card.findUnique({ where: { id } });
    if (!card) throw new NotFoundException('Card not found');

    return this.prisma.card.update({
      where: { id },
      data: dto,
    });
  }

  async freeze(id: string) {
    const card = await this.prisma.card.findUnique({ where: { id } });
    if (!card) throw new NotFoundException('Card not found');
    if (card.status === 'CLOSED') throw new BadRequestException('Cannot freeze a closed card');
    if (card.status === 'EXPIRED') throw new BadRequestException('Cannot freeze an expired card');

    return this.prisma.card.update({
      where: { id },
      data: { status: 'FROZEN' },
    });
  }

  async unfreeze(id: string) {
    const card = await this.prisma.card.findUnique({ where: { id } });
    if (!card) throw new NotFoundException('Card not found');
    if (card.status !== 'FROZEN') throw new BadRequestException('Card is not frozen');

    return this.prisma.card.update({
      where: { id },
      data: { status: 'ACTIVE' },
    });
  }

  async close(id: string) {
    const card = await this.prisma.card.findUnique({ where: { id } });
    if (!card) throw new NotFoundException('Card not found');
    if (card.status === 'CLOSED') throw new BadRequestException('Card is already closed');

    return this.prisma.card.update({
      where: { id },
      data: { status: 'CLOSED' },
    });
  }

  async setLimit(id: string, limit: number) {
    const card = await this.prisma.card.findUnique({ where: { id } });
    if (!card) throw new NotFoundException('Card not found');
    if (card.status === 'CLOSED') throw new BadRequestException('Cannot set limit on closed card');

    return this.prisma.card.update({
      where: { id },
      data: { spendingLimit: limit },
    });
  }
}
