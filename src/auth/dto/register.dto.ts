import { IsEmail, IsNotEmpty, MinLength, IsArray, IsOptional, ArrayUnique } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty()
  nombre: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  roles?: string[]; // ej ['editor']
}
