import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { WalletsModule } from './modules/wallets/wallets.module';
import { TransactionsModule } from './modules/transactions/transactions.module';
import { CardsModule } from './modules/cards/cards.module';
import { BeneficiariesModule } from './modules/beneficiaries/beneficiaries.module';
import { KycModule } from './modules/kyc/kyc.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AuditModule } from './modules/audit/audit.module';
import { AdminModule } from './modules/admin/admin.module';
import { RolesModule } from './modules/roles/roles.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import { FraudModule } from './modules/fraud/fraud.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { ValidationPipe } from './common/pipes/validation.pipe';
import { AuditMiddleware } from './common/middleware/audit.middleware';
import { DeviceFingerprintMiddleware } from './common/middleware/device-fingerprint.middleware';
import throttlerConfig from './config/throttler.config';

@Module({
  imports: [
    ThrottlerModule.forRoot(throttlerConfig()),
    AuthModule,
    UsersModule,
    WalletsModule,
    TransactionsModule,
    CardsModule,
    BeneficiariesModule,
    KycModule,
    NotificationsModule,
    AuditModule,
    AdminModule,
    RolesModule,
    PermissionsModule,
    FraudModule,
    AnalyticsModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(AuditMiddleware, DeviceFingerprintMiddleware)
      .forRoutes('*');
  }
}
