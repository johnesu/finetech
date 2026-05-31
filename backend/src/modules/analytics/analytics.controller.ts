import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminRolesGuard } from '../admin/guards/roles.guard';
import { AdminRoles } from '../admin/decorators/roles.decorator';

@ApiTags('Analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AdminRolesGuard)
@AdminRoles('superadmin', 'admin')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('revenue')
  @ApiOperation({ summary: 'Get revenue analytics' })
  @ApiQuery({ name: 'startDate', required: false })
  @ApiQuery({ name: 'endDate', required: false })
  getRevenue(@Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    return this.analyticsService.getRevenue(startDate, endDate);
  }

  @Get('user-growth')
  @ApiOperation({ summary: 'Get user growth analytics' })
  @ApiQuery({ name: 'startDate', required: false })
  @ApiQuery({ name: 'endDate', required: false })
  getUserGrowth(@Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    return this.analyticsService.getUserGrowth(startDate, endDate);
  }

  @Get('transaction-trends')
  @ApiOperation({ summary: 'Get transaction trend analytics' })
  @ApiQuery({ name: 'startDate', required: false })
  @ApiQuery({ name: 'endDate', required: false })
  getTransactionTrends(@Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    return this.analyticsService.getTransactionTrends(startDate, endDate);
  }

  @Get('comprehensive')
  @ApiOperation({ summary: 'Get comprehensive analytics report' })
  @ApiQuery({ name: 'startDate', required: false })
  @ApiQuery({ name: 'endDate', required: false })
  getComprehensiveReport(@Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    return this.analyticsService.getComprehensiveReport(startDate, endDate);
  }
}
