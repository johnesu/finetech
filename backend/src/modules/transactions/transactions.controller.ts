import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto, ReverseTransactionDto } from './dto/create-transaction.dto';
import { QueryTransactionDto } from './dto/query-transaction.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new transaction' })
  create(@Body() dto: CreateTransactionDto) {
    return this.transactionsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all transactions' })
  findAll(@Query() query: QueryTransactionDto) {
    return this.transactionsService.findAll(query);
  }

  @Get('summary')
  @ApiOperation({ summary: 'Get transaction summary' })
  getSummary(@CurrentUser('id') userId?: string) {
    return this.transactionsService.getSummary(userId);
  }

  @Get('reference/:reference')
  @ApiOperation({ summary: 'Find transaction by reference' })
  findByReference(@Param('reference') reference: string) {
    return this.transactionsService.findByReference(reference);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get transaction by ID' })
  findById(@Param('id') id: string) {
    return this.transactionsService.findById(id);
  }

  @Post(':id/reverse')
  @ApiOperation({ summary: 'Reverse a transaction' })
  reverse(@Param('id') id: string, @Body() dto: ReverseTransactionDto) {
    return this.transactionsService.reverse(id, dto);
  }
}
