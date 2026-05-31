import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { KycService } from './kyc.service';
import { SubmitKycDto } from './dto/submit-kyc.dto';
import { ReviewKycDto } from './dto/review-kyc.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('KYC')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('kyc')
export class KycController {
  constructor(private readonly kycService: KycService) {}

  @Post('submit')
  @ApiOperation({ summary: 'Submit KYC document' })
  submit(@CurrentUser('id') userId: string, @Body() dto: SubmitKycDto) {
    return this.kycService.submit(userId, dto);
  }

  @Get('status')
  @ApiOperation({ summary: 'Get KYC status' })
  getStatus(@CurrentUser('id') userId: string) {
    return this.kycService.getKycStatus(userId);
  }

  @Get()
  @ApiOperation({ summary: 'List all KYC documents' })
  findAll(@CurrentUser('id') userId?: string) {
    return this.kycService.findAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get KYC document by ID' })
  findById(@Param('id') id: string) {
    return this.kycService.findById(id);
  }

  @Post(':id/review')
  @ApiOperation({ summary: 'Review KYC document (Admin)' })
  review(@Param('id') id: string, @CurrentUser('id') adminId: string, @Body() dto: ReviewKycDto) {
    return this.kycService.review(id, adminId, dto);
  }
}
