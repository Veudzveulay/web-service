import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

import 'dotenv/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('Task API')
    .setDescription('REST API for managing tasks - TP Final')
    .setVersion('1.0')
    .addApiKey(
      {
        type: 'apiKey',
        name: process.env.API_AUTH_TOKEN_NAME || 'api-auth-token',
        in: 'header',
      },
      'API_AUTH_TOKEN',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
