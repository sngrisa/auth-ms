import {
  IsEmail,
  IsOptional,
  IsString,
  IsStrongPassword,

  MinLength,
} from 'class-validator';

export class RegisterAuthDto {

  @IsString()
  @MinLength(3)
  @IsOptional()
  username?: string;

  @MinLength(3)
  @IsEmail()
  email: string;

  @MinLength(6)
  @IsString()
  @IsStrongPassword()
  password: string;
}
