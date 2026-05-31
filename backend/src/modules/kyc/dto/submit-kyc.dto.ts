import { IsString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { KycDocumentType } from '@prisma/client';

export class SubmitKycDto {
  @ApiProperty({ enum: KycDocumentType })
  @IsEnum(KycDocumentType)
  type: KycDocumentType;

  @ApiProperty()
  @IsString()
  documentUrl: string;
}
