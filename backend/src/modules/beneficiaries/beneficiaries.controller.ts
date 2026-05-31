import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { BeneficiariesService } from './beneficiaries.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class CreateBeneficiaryDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  accountNumber: string;

  @ApiProperty()
  @IsString()
  bankCode: string;

  @ApiProperty()
  @IsString()
  bankName: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isFavorite?: boolean;
}

class UpdateBeneficiaryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  accountNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  bankCode?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  bankName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isFavorite?: boolean;
}

@ApiTags('Beneficiaries')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('beneficiaries')
export class BeneficiariesController {
  constructor(private readonly beneficiariesService: BeneficiariesService) {}

  @Post()
  @ApiOperation({ summary: 'Add a beneficiary' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateBeneficiaryDto) {
    return this.beneficiariesService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List beneficiaries' })
  @ApiQuery({ name: 'search', required: false })
  findAll(@CurrentUser('id') userId: string, @Query('search') search?: string) {
    return this.beneficiariesService.findAll(userId, search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get beneficiary by ID' })
  findById(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.beneficiariesService.findById(id, userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update beneficiary' })
  update(@Param('id') id: string, @CurrentUser('id') userId: string, @Body() dto: UpdateBeneficiaryDto) {
    return this.beneficiariesService.update(id, userId, dto);
  }

  @Post(':id/favorite')
  @ApiOperation({ summary: 'Toggle favorite' })
  toggleFavorite(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.beneficiariesService.toggleFavorite(id, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove beneficiary' })
  remove(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.beneficiariesService.remove(id, userId);
  }
}
