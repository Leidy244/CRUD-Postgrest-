// Importa la función que crea la aplicación NestJS
import { NestFactory } from '@nestjs/core';

// Importa el módulo principal de la aplicación
import { AppModule } from './app.module';

// Importa ValidationPipe para validar DTOs globalmente
import { ValidationPipe } from '@nestjs/common';

// Importa las herramientas para configurar Swagger
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// Función principal que arranca la aplicación
async function bootstrap() {

  // Crea la aplicación NestJS usando el módulo principal
  const app = await NestFactory.create(AppModule);

  // Aplica validación global a todas las peticiones
  // whitelist: true elimina propiedades que no estén en los DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
    }),
  );

  // CONFIGURACIÓN DE SWAGGER

  // Construye la configuración básica de la documentación
  const config = new DocumentBuilder()
    // Título de la API
    .setTitle('API')

    // Descripción general que aparece en Swagger
    .setDescription('The haptica API description')

    // Versión de la API
    .setVersion('1.0')
    .build();

  // Genera el documento Swagger a partir de la configuración
  const document = SwaggerModule.createDocument(app, config);

  // Expone la documentación en la ruta /docs
  SwaggerModule.setup('docs', app, document);

  // INICIO DEL SERVIDOR

  // Levanta el servidor en el puerto definido en .env
  // Si no existe, usa el puerto 3000 por defecto
  await app.listen(process.env.PORT ?? 3000);
}

// Ejecuta la función bootstrap
bootstrap();
