import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WalletsService } from './wallets.service';
import { CreateWalletDto, FundWalletDto, TransferDto } from './dto/create-wallet.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Wallets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('wallets')
export class WalletsController {
  constructor(private readonly walletsService: WalletsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new wallet' })
  create(@Body() dto: CreateWalletDto) {
    return this.walletsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all wallets' })
  findAll(@CurrentUser('id') userId?: string) {
    return this.walletsService.findAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get wallet by ID' })
  findById(@Param('id') id: string) {
    return this.walletsService.findById(id);
  }

  @Get(':id/balance')
  @ApiOperation({ summary: 'Get wallet balance' })
  getBalance(@Param('id') id: string) {
    return this.walletsService.getBalance(id);
  }

  @Post(':id/credit')
  @ApiOperation({ summary: 'Credit wallet' })
  credit(
    @Param('id') id: string,
    @Body() dto: FundWalletDto,
  ) {
    return this.walletsService.credit(id, dto.amount, `TXN-${Date.now()}`, dto.description);
  }

  @Post(':id/debit')
  @ApiOperation({ summary: 'Debit wallet' })
  debit(
    @Param('id') id: string,
    @Body() dto: FundWalletDto,
  ) {
    return this.walletsService.debit(id, dto.amount, `TXN-${Date.now()}`, dto.description);
  }

  @Post('transfer')
  @ApiOperation({ summary: 'Transfer between wallets' })
  transfer(@Body() dto: TransferDto) {
    return this.walletsService.transfer(dto.receiverWalletId, dto.receiverWalletId, dto.amount, dto.description);
  }
}
