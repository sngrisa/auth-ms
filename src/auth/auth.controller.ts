import { Controller, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegisterAuthDto } from './dto/registerAuth.dto';
import { LoginAuthDto } from './dto/loginAut.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern('registerUser')
  registerUser(@Payload() createAuthDato: RegisterAuthDto) {
    return this.authService.registerUser(createAuthDato);
  }

  @MessagePattern('loginUser')
  loginUser(@Payload() loginAuthDto: LoginAuthDto) {
    return this.authService.loginUser(loginAuthDto);
  }

  @MessagePattern('verifyToken')
  verifyToken(@Payload() token: string) {
    return this.authService.verifyToken(token);
  }
}
