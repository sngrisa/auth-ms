import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { RpcCustomExceptionFilter } from './config/rpc-exceptions';
import { envs } from './config/env.config';


const Main = async () => {

  const logger: Logger = new Logger('Auth Microservice');
   const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.NATS,
      options: {
        servers: envs.NATS_SERVER
      },
    },
  );

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true
  }));

  app.useGlobalFilters(new RpcCustomExceptionFilter());

  await app.listen();
  logger.log(`Microservice running with ${envs.PORT}`);
  logger.log(`Nats Server in port ${envs.NATS_SERVER}`);
}

Main();