import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.TCP,
    options: { host: process.env.HOST, port: process.env.PORT1 },
  });
  app.useGlobalPipes(new ValidationPipe());
  await app.listen();
  console.log('User Service running on localhost:3001');
}
bootstrap();
