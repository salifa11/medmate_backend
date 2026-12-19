import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // All routes become http://localhost:8089/api/v1/...
  app.setGlobalPrefix('api/v1');

  // Validates every incoming DTO and strips fields not defined in it
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const port = process.env.PORT ?? 8089;
  await app.listen(port);
  console.log(`MedMate API running on http://localhost:${port}/api/v1`);
}

bootstrap();