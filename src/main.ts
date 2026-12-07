import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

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

  // informasi umum yang tampil di halaman dokumentasi
  const config = new DocumentBuilder()
    .setTitle('Toko Online API')
    .setDescription('Dokumentasi API toko online (auth, users, roles, permissions, dst.)')
    .setVersion('1.0')
    .addBearerAuth() // tombol "Authorize" untuk memasukkan JWT
    .build();

  // membaca semua controller dan DTO lalu membuat dokumen OpenAPI
  const document = SwaggerModule.createDocument(app, config);

  // halaman dokumentasi bisa dibuka di http://localhost:3000/api-docs
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
