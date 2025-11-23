import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Allow your React app to call this backend
  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Sunshine AI backend running on port ${port}`);
}
bootstrap();
