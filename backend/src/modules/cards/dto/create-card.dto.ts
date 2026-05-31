import { IsString, IsEnum, IsOptional, IsNumber, IsBoolean, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CardType, CardBrand } from '@prisma/client';

export class CreateCardDto {
  @ApiProperty()
  @IsString()
  walletId: string;

  @ApiProperty({ enum: CardType })
  @IsEnum(CardType)
  cardType: CardType;

  @ApiProperty({ enum: CardBrand })
  @IsEnum(CardBrand)
  brand: CardBrand;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  spendingLimit?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isInternational?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isOnline?: boolean;
}
