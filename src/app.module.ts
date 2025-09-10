import { Module } from '@nestjs/common';
import { NATSModule } from './config/nats-server.config';
import { MongooseModule } from '@nestjs/mongoose';
import { envs } from './config/env.config';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [NATSModule, AuthModule, MongooseModule.forRoot(envs.DATABASE_URL)],
})
export class AppModule {}
