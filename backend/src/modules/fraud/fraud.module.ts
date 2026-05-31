import { Module } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { FraudController } from './fraud.controller';
import { FraudService } from './fraud.service';

@Module({
  controllers: [FraudController],
  providers: [FraudService, PrismaService],
  exports: [FraudService],
})
export class FraudModule {}
