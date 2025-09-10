import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { NATSModule } from '../config/nats-server.config';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './entitys/user.model';
import { AuthController } from './auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { envs } from 'src/config/env.config';

@Module({
  imports: [
    NATSModule,
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.register({
      global: true,
      secret: envs.JWT_SECRET,
      signOptions: { expiresIn: '2h' },
    })
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
