import { IsOptional, IsNumber, IsBoolean, Min, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CardStatus } from '@prisma/client';

export class UpdateCardDto {
  @ApiPropertyOptional({ enum: CardStatus })
  @IsOptional()
  @IsEnum(CardStatus)
  status?: CardStatus;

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
