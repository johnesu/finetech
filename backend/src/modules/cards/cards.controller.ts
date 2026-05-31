import { Controller, Get, Post, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Cards')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  @ApiOperation({ summary: 'Issue a new card' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateCardDto) {
    return this.cardsService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all cards' })
  findAll(@CurrentUser('id') userId?: string) {
    return this.cardsService.findAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get card by ID' })
  findById(@Param('id') id: string) {
    return this.cardsService.findById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update card' })
  update(@Param('id') id: string, @Body() dto: UpdateCardDto) {
    return this.cardsService.update(id, dto);
  }

  @Post(':id/freeze')
  @ApiOperation({ summary: 'Freeze card' })
  freeze(@Param('id') id: string) {
    return this.cardsService.freeze(id);
  }

  @Post(':id/unfreeze')
  @ApiOperation({ summary: 'Unfreeze card' })
  unfreeze(@Param('id') id: string) {
    return this.cardsService.unfreeze(id);
  }

  @Post(':id/close')
  @ApiOperation({ summary: 'Close card' })
  close(@Param('id') id: string) {
    return this.cardsService.close(id);
  }

  @Post(':id/limit')
  @ApiOperation({ summary: 'Set spending limit' })
  setLimit(@Param('id') id: string, @Body('limit') limit: number) {
    return this.cardsService.setLimit(id, limit);
  }
}
