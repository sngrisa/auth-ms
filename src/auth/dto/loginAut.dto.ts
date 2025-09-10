import { Type } from "class-transformer";
import { IsString, MinLength, IsOptional, IsEmail, IsStrongPassword, IsUUID } from "class-validator";

export class LoginAuthDto{

      @IsUUID()
      @MinLength(3)
      @IsOptional()
      idUser?: string;

      @IsString()
      @MinLength(3)
      @IsOptional()
      @Type(()=> String)
      username?: string;
    
      @MinLength(3)
      @IsEmail()
      @Type(()=> String)
      email: string;
    
      @MinLength(6)
      @IsString()
      @IsStrongPassword()
      @Type(()=> String)
      password: string;

}