import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { KycDocumentStatus } from '@prisma/client';

export class ReviewKycDto {
  @ApiProperty({ enum: KycDocumentStatus })
  @IsEnum(KycDocumentStatus)
  status: KycDocumentStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  rejectionReason?: string;
}
