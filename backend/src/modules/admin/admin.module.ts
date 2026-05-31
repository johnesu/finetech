import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaService } from '../../prisma.service';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { AdminRolesGuard } from './guards/roles.guard';
import jwtConfig from '../../config/jwt.config';

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: jwtConfig,
    }),
  ],
  controllers: [AdminController],
  providers: [AdminService, PrismaService, AdminRolesGuard],
  exports: [AdminService],
})
export class AdminModule {}
