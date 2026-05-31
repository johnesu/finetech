import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe, Logger } from '@nestjs/common';
import helmet from 'helmet';
import { AppModule } from './app.module';
import corsConfig from './config/cors.config';
import appConfig from './config/app.config';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  const config = appConfig();

  app.use(helmet());
  app.enableCors(corsConfig());

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Fintech Platform API')
    .setDescription('Complete fintech platform backend API')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Auth', 'Authentication endpoints')
    .addTag('Users', 'User management')
    .addTag('Wallets', 'Wallet management')
    .addTag('Transactions', 'Transaction management')
    .addTag('Cards', 'Card management')
    .addTag('Beneficiaries', 'Beneficiary management')
    .addTag('KYC', 'KYC document management')
    .addTag('Notifications', 'Notification management')
    .addTag('Audit', 'Audit log management')
    .addTag('Admin', 'Admin operations')
    .addTag('Roles', 'Role management')
    .addTag('Permissions', 'Permission management')
    .addTag('Fraud', 'Fraud detection')
    .addTag('Analytics', 'Analytics and reports')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = config.port;
  await app.listen(port);
  logger.log(`Application running on port ${port}`);
  logger.log(`Swagger docs at http://localhost:${port}/api/docs`);
}

bootstrap();
