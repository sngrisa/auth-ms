import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { envs } from './env.config';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: envs.NATS_SERVICE,
        transport: Transport.NATS,
        options: {
          servers: envs.NATS_SERVER,
        },
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class NATSModule {}
