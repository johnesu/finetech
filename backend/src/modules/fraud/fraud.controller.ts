import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { FraudService } from './fraud.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminRolesGuard } from '../admin/guards/roles.guard';
import { AdminRoles } from '../admin/decorators/roles.decorator';

@ApiTags('Fraud')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AdminRolesGuard)
@AdminRoles('superadmin', 'admin')
@Controller('fraud')
export class FraudController {
  constructor(private readonly fraudService: FraudService) {}

  @Get()
  @ApiOperation({ summary: 'List fraud flags' })
  @ApiQuery({ name: 'status', required: false })
  @ApiQuery({ name: 'severity', required: false })
  @ApiQuery({ name: 'userId', required: false })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  findAll(@Query() query: any) {
    return this.fraudService.findAll(query);
  }

  @Post(':id/investigate')
  @ApiOperation({ summary: 'Mark flag as investigating' })
  investigate(@Param('id') id: string) {
    return this.fraudService.investigate(id);
  }

  @Post(':id/resolve')
  @ApiOperation({ summary: 'Resolve fraud flag' })
  resolve(@Param('id') id: string, @Body('resolvedBy') resolvedBy: string) {
    return this.fraudService.resolve(id, resolvedBy);
  }
}
