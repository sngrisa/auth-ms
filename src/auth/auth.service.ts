import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RegisterAuthDto } from './dto/registerAuth.dto';
import { RpcException } from '@nestjs/microservices';
import { User } from './entitys/user.model';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LoginAuthDto } from './dto/loginAut.dto';
import { JwtPayload } from 'jsonwebtoken';
import { JwtService } from '@nestjs/jwt';
import { envs } from 'src/config/env.config';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    private readonly jwt: JwtService,
  ) {}

  async generateJWT(payload: JwtPayload) {
    return this.jwt.sign(payload);
  }

  async registerUser(registerAutDto: RegisterAuthDto): Promise<User> {
    const { email, password, ...restUser } = registerAutDto;
    try {
      if (!email || !password) {
        throw new RpcException({
          status: 400,
          message: 'Email and password are required',
        });
      }

      const existingUser = await this.userModel.findOne({ email });

      if (existingUser) {
        throw new RpcException({
          status: 400,
          message: 'User already exists with this email',
        });
      }

      const newUser = await this.userModel.create({
        ...restUser,
        email,
        password: await bcrypt.hash(password, 10),
      });
      const { password: __, ...rest } = newUser;
      return newUser;
    } catch (err: any) {
      throw new RpcException({
        status: HttpStatus.BAD_REQUEST,
        message: err,
      });
    }
  }

  async loginUser(loginUserDto: LoginAuthDto): Promise<User | any> {
    const { email, password } = loginUserDto;
    try {
      const user = await this.userModel.findOne({ email });
      if (!user) {
        throw new RpcException({
          status: HttpStatus.BAD_REQUEST,
          message: `User not exists`,
        });
      }
      const passwordValidated = await bcrypt.compareSync(
        password,
        user.password,
      );
      if (!passwordValidated) {
        throw new RpcException({
          status: HttpStatus.BAD_REQUEST,
          message: `Password not validated or not correct`,
        });
      }
      const { password: __, ...userWithoutPassword } = user.toObject();
      return {
        user: userWithoutPassword,
        token: await this.generateJWT(userWithoutPassword),
      };
    } catch (err: any) {
      throw new RpcException({
        status: HttpStatus.BAD_REQUEST,
        message: err,
      });
    }
  }

  async verifyToken(token: string): Promise<any> {
    try {
      const { sub, iat, exp, ...user } = this.jwt.verify(token, {
        secret: envs.JWT_SECRET,
      });

      return {
        user: user,
        token: await this.generateJWT(user),
      };
    } catch (error) {
      throw new RpcException({
        status: 401,
        message: 'Invalid token',
      });
    }
  }
}
