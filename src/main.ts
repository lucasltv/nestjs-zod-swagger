import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { cleanupOpenApiDoc } from 'nestjs-zod';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // TODO: add env var to enable/disable swagger, and basic auth in production
  // if (process.env.NODE_ENV === 'development') {
  const config = new DocumentBuilder()
    .setTitle('nestjs-zod POC')
    .setDescription('...')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, cleanupOpenApiDoc(document));

  // Optional (for non development environments): if you want to protect the docs with basic auth, you can use express-basic-auth middleware
  // import basicAuth from 'express-basic-auth';

  // app.use(
  //   '/docs',
  //   basicAuth({
  //     users: { [process.env.SWAGGER_USER]: process.env.SWAGGER_PASS },
  //     challenge: true, // faz o browser exibir o prompt de login
  //   }),
  // );

  // SwaggerModule.setup depois do middleware
  // SwaggerModule.setup('docs', app, cleanupOpenApiDoc(document));

  // Outra possibiidade, agregar com env:
  //     const swaggerEnabled = process.env.SWAGGER_ENABLED === 'true';

  // if (swaggerEnabled) {
  //   if (process.env.NODE_ENV === 'production') {
  //     app.use('/docs', basicAuth({
  //       users: { [process.env.SWAGGER_USER]: process.env.SWAGGER_PASS },
  //       challenge: true,
  //     }));
  //   }

  //   const document = SwaggerModule.createDocument(app, config);
  //   SwaggerModule.setup('docs', app, cleanupOpenApiDoc(document));
  // }
  // }

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap().catch((err) => {
  console.error('Error starting server:', err);
  process.exit(1);
});
